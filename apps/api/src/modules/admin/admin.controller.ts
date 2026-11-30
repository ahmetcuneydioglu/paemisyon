import {
  BadRequestException,
  Body,
  Controller,
  DefaultValuePipe,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import type { ContentStatus } from '@prisma/client';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import type { AuthenticatedUser } from '../auth/auth.types';
import { AdminDashboardService } from './dashboard/admin-dashboard.service';
import { AdminMetricsService } from './dashboard/admin-metrics.service';
import { AdminCatalogService } from './catalog/admin-catalog.service';
import { AdminQuestionsService } from './questions/admin-questions.service';
import { kaynakTuruMu, type KaynakTuru } from './questions/kaynak-turu';
import { AdminUsersService } from './users/admin-users.service';
import { AdminLawArticlesService } from './law-articles/admin-law-articles.service';
import { AuditService } from './audit.service';
import { SETTING_KEYS, SettingsService } from '../../infra/settings/settings.service';
import {
  DUEL_BOT_COUNTS_DAILY_DEFAULT,
  DUEL_BOTS_ENABLED_DEFAULT,
  DUEL_ENABLED_DEFAULT,
  DUEL_FREE_DAILY_LIMIT_DEFAULT,
} from '../duel/duel.config';
import { ReviewPromptService } from '../review-prompt/review-prompt.service';
import { ReportsService } from '../reports/reports.service';
import { UpsertQuestionDto } from './dto/upsert-question.dto';
import { UpsertLawArticleDto } from './dto/law-article.dto';
import {
  AttachCourseDto,
  ReorderDto,
  UpsertCourseDto,
  UpsertSectionDto,
  UpsertTopicDto,
  UpdateExamTypeDto,
} from './dto/catalog.dto';

/**
 * /api/v1/admin — panel API'si (Doc 9). RBAC (Doc 8):
 *  - editor: yalnızca içerik (katalog + soru taslak/inceleme).
 *  - admin: her şey (onay, kullanıcı, gelir, audit).
 */
@Controller('admin')
@UseGuards(JwtAuthGuard, RolesGuard)
export class AdminController {
  constructor(
    private readonly dashboard: AdminDashboardService,
    private readonly metrics: AdminMetricsService,
    private readonly catalog: AdminCatalogService,
    private readonly questions: AdminQuestionsService,
    private readonly users: AdminUsersService,
    private readonly lawArticles: AdminLawArticlesService,
    private readonly audit: AuditService,
    private readonly reports: ReportsService,
    private readonly settings: SettingsService,
    private readonly reviewPrompts: ReviewPromptService,
  ) {}

  // ── Mevzuat kimliği (Doc 29 §17): kısaltma/alias/tür/resmî URL ──
  @Get('legislation')
  @Roles('admin', 'editor')
  legislationMeta(@Query('topicId', ParseUUIDPipe) topicId: string) {
    return this.lawArticles.getLegislationMeta(topicId);
  }

  @Patch('legislation')
  @Roles('admin')
  updateLegislationMeta(
    @CurrentUser() actor: AuthenticatedUser,
    @Body()
    body: {
      topicId?: string;
      shortName?: string | null;
      number?: string | null;
      aliases?: string[];
      type?: string;
      officialSourceUrl?: string | null;
      effectiveInfo?: string | null;
    },
  ) {
    if (!body.topicId) throw new BadRequestException('topicId gerekli.');
    const { topicId, ...dto } = body;
    return this.lawArticles.updateLegislationMeta(actor, topicId, dto);
  }

  // ── Uygulama ayarları ──
  @Get('settings')
  @Roles('admin')
  async getSettings() {
    return {
      showQuestionSource: await this.settings.showQuestionSource(),
      coachCikmisSinavKarti: await this.settings.coachCikmisSinavKarti(),
      mobilAnasayfaV2: await this.settings.mobilAnasayfaV2(),
      flashcardsEnabled: await this.settings.flashcardsEnabled(),
      flashcardsFreeDailyLimit: await this.settings.flashcardsFreeDailyLimit(),
      // Doc 57: mağaza değerlendirme istemi kill switch (açıkken hiç istem üretilmez).
      reviewPromptKillSwitch: await this.settings.getBool(
        SETTING_KEYS.reviewPromptKillSwitch,
        false,
      ),
      // Doc 59: düello herkese açık mı; ücretsiz adayın günlük maç hakkı (0 = sınırsız).
      duelEnabled: await this.settings.getBool(SETTING_KEYS.duelEnabled, DUEL_ENABLED_DEFAULT),
      duelFreeDailyLimit: await this.settings.getInt(
        SETTING_KEYS.duelFreeDailyLimit,
        DUEL_FREE_DAILY_LIMIT_DEFAULT,
      ),
      // Doc 59 §14: ev sahibi oyuncular (rakip bulunamayınca bot) ve bot maçının günlük hakka etkisi.
      duelBotsEnabled: await this.settings.getBool(
        SETTING_KEYS.duelBotsEnabled,
        DUEL_BOTS_ENABLED_DEFAULT,
      ),
      duelBotCountsDaily: await this.settings.getBool(
        SETTING_KEYS.duelBotCountsDaily,
        DUEL_BOT_COUNTS_DAILY_DEFAULT,
      ),
    };
  }

  /// Ayarları aç/kapa. Değişiklik ~1 dk içinde tüm istemcilere yansır
  /// (SettingsService önbelleği).
  ///   showQuestionSource      — kaynak etiketi gösterimi (Doc 9)
  ///   coachCikmisSinavKarti   — Bugün ekranındaki çıkmış sınav keşif kartı
  ///                             (Doc 36 §7.2). Ekranı içeren mağaza sürümü
  ///                             yayına çıkmadan AÇMA.
  ///   mobilAnasayfaV2         — mobil yeni anasayfa herkese (Doc 48); kapalıyken
  ///                             yalnız admin ve beta rolleri görür.
  ///   flashcardsEnabled       — bilgi kartları herkese (Doc 56); kapalıyken yalnız
  ///                             admin ve beta görür, odalarda kart satırı çizilmez.
  ///   flashcardsFreeDailyLimit — ücretsiz adayın günlük kart hakkı (Doc 56 §3h);
  ///                             0 = sınırsız, Premium hep sınırsız.
  ///   duelEnabled             — düello herkese (Doc 59); kapalıyken yalnız admin ve beta
  ///                             görür. Düelloyu içeren mağaza sürümü (2.1.0) yayılmadan AÇMA.
  ///   duelFreeDailyLimit      — ücretsiz adayın günlük maç hakkı (1'e 1 + salon);
  ///                             0 = sınırsız, Premium hep sınırsız.
  ///   duelBotsEnabled         — rakip bulunamayınca ev sahibi oyuncu devreye girsin (Doc 59 §14).
  ///   duelBotCountsDaily      — bot maçı ücretsiz adayın günlük hakkından düşsün.
  @Patch('settings')
  @Roles('admin')
  async updateSettings(
    @CurrentUser() actor: AuthenticatedUser,
    @Body()
    body: {
      showQuestionSource?: boolean;
      coachCikmisSinavKarti?: boolean;
      mobilAnasayfaV2?: boolean;
      flashcardsEnabled?: boolean;
      flashcardsFreeDailyLimit?: number;
      reviewPromptKillSwitch?: boolean;
      duelEnabled?: boolean;
      duelFreeDailyLimit?: number;
      duelBotsEnabled?: boolean;
      duelBotCountsDaily?: boolean;
    },
  ) {
    if (body.duelFreeDailyLimit !== undefined) {
      const n = body.duelFreeDailyLimit;
      if (!Number.isInteger(n) || n < 0 || n > 1000)
        throw new BadRequestException('duelFreeDailyLimit 0–1000 arası tam sayı olmalı.');
      await this.settings.set(SETTING_KEYS.duelFreeDailyLimit, String(n));
      await this.audit.log(actor, 'settings.update', 'setting', SETTING_KEYS.duelFreeDailyLimit, {
        value: n,
      });
    }
    if (body.flashcardsFreeDailyLimit !== undefined) {
      const n = body.flashcardsFreeDailyLimit;
      if (!Number.isInteger(n) || n < 0 || n > 1000)
        throw new BadRequestException('flashcardsFreeDailyLimit 0–1000 arası tam sayı olmalı.');
      await this.settings.set(SETTING_KEYS.flashcardsFreeDailyLimit, String(n));
    }
    const degisenler: [string, boolean | undefined][] = [
      [SETTING_KEYS.showQuestionSource, body.showQuestionSource],
      [SETTING_KEYS.coachCikmisSinavKarti, body.coachCikmisSinavKarti],
      [SETTING_KEYS.mobilAnasayfaV2, body.mobilAnasayfaV2],
      [SETTING_KEYS.flashcardsEnabled, body.flashcardsEnabled],
      [SETTING_KEYS.reviewPromptKillSwitch, body.reviewPromptKillSwitch],
      [SETTING_KEYS.duelEnabled, body.duelEnabled],
      [SETTING_KEYS.duelBotsEnabled, body.duelBotsEnabled],
      [SETTING_KEYS.duelBotCountsDaily, body.duelBotCountsDaily],
    ];
    for (const [key, value] of degisenler) {
      if (typeof value !== 'boolean') continue;
      await this.settings.set(key, String(value));
      await this.audit.log(actor, 'settings.update', 'setting', key, { value });
    }
    return this.getSettings();
  }

  // ── Dashboard ──
  @Get('dashboard')
  @Roles('admin', 'editor')
  overview() {
    return this.dashboard.overview();
  }

  /// Yeni anasayfa metrikleri (Doc 48 Faz 5) — salt okuma; gün 1–60 aralığına
  /// kırpılır.
  @Get('metrics/home-v2')
  @Roles('admin')
  homeV2Metrics(@Query('days', new DefaultValuePipe(14), ParseIntPipe) days: number) {
    return this.metrics.homeV2(days);
  }

  // ── Katalog (içerik ağacı) ──
  @Get('catalog/tree')
  @Roles('admin', 'editor')
  tree() {
    return this.catalog.tree();
  }

  // Müfredat yönetim ağacı (Doc 21): Sınav Türü → Bölüm → Ders → Konu ağacı.
  @Get('catalog/curriculum')
  @Roles('admin', 'editor')
  curriculum() {
    return this.catalog.curriculum();
  }

  // ── Sınav türü: resmî tarih (Doc 48 A2) — geri sayım ve sınav modu herkes
  //    için bundan beslenir; yalnız admin değiştirir, işlem kaydına yazılır.
  @Patch('catalog/exam-types/:id')
  @Roles('admin')
  updateExamType(
    @CurrentUser() actor: AuthenticatedUser,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateExamTypeDto,
  ) {
    return this.catalog.updateExamType(actor, id, dto);
  }

  // ── Bölüm (ExamSection) ──
  @Post('catalog/sections')
  @Roles('admin', 'editor')
  createSection(@CurrentUser() actor: AuthenticatedUser, @Body() dto: UpsertSectionDto) {
    return this.catalog.createSection(actor, dto);
  }

  @Patch('catalog/sections/:id')
  @Roles('admin', 'editor')
  updateSection(
    @CurrentUser() actor: AuthenticatedUser,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpsertSectionDto,
  ) {
    return this.catalog.updateSection(actor, id, dto);
  }

  @Delete('catalog/sections/:id')
  @Roles('admin')
  deleteSection(@CurrentUser() actor: AuthenticatedUser, @Param('id', ParseUUIDPipe) id: string) {
    return this.catalog.deleteSection(actor, id);
  }

  @Post('catalog/sections/:id/courses')
  @Roles('admin', 'editor')
  attachCourse(
    @CurrentUser() actor: AuthenticatedUser,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: AttachCourseDto,
  ) {
    return this.catalog.attachCourse(actor, id, dto);
  }

  @Delete('catalog/sections/:id/courses/:courseId')
  @Roles('admin', 'editor')
  detachCourse(
    @CurrentUser() actor: AuthenticatedUser,
    @Param('id', ParseUUIDPipe) id: string,
    @Param('courseId', ParseUUIDPipe) courseId: string,
  ) {
    return this.catalog.detachCourse(actor, id, courseId);
  }

  // Sıralama (sürükle-bırak): { entity, ids[] }
  @Patch('catalog/reorder')
  @Roles('admin', 'editor')
  reorder(@CurrentUser() actor: AuthenticatedUser, @Body() dto: ReorderDto) {
    return this.catalog.reorder(actor, dto);
  }

  @Post('catalog/courses')
  @Roles('admin', 'editor')
  createCourse(@CurrentUser() actor: AuthenticatedUser, @Body() dto: UpsertCourseDto) {
    return this.catalog.createCourse(actor, dto);
  }

  @Patch('catalog/courses/:id')
  @Roles('admin', 'editor')
  updateCourse(
    @CurrentUser() actor: AuthenticatedUser,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpsertCourseDto,
  ) {
    return this.catalog.updateCourse(actor, id, dto);
  }

  @Delete('catalog/courses/:id')
  @Roles('admin')
  deleteCourse(@CurrentUser() actor: AuthenticatedUser, @Param('id', ParseUUIDPipe) id: string) {
    return this.catalog.deleteCourse(actor, id);
  }

  @Post('catalog/topics')
  @Roles('admin', 'editor')
  createTopic(@CurrentUser() actor: AuthenticatedUser, @Body() dto: UpsertTopicDto) {
    return this.catalog.createTopic(actor, dto);
  }

  @Patch('catalog/topics/:id')
  @Roles('admin', 'editor')
  updateTopic(
    @CurrentUser() actor: AuthenticatedUser,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpsertTopicDto,
  ) {
    return this.catalog.updateTopic(actor, id, dto);
  }

  @Delete('catalog/topics/:id')
  @Roles('admin')
  deleteTopic(@CurrentUser() actor: AuthenticatedUser, @Param('id', ParseUUIDPipe) id: string) {
    return this.catalog.deleteTopic(actor, id);
  }

  // ── Sorular (sürümlü editoryal akış) ──
  @Get('questions')
  @Roles('admin', 'editor')
  listQuestions(
    @Query('status') status?: ContentStatus,
    @Query('topicId') topicId?: string,
    @Query('search') search?: string,
    @Query('sourceKind') sourceKind?: string,
    @Query('page') page?: string,
    // Doc 49 A0 / T3: panel pageSize gönderiyordu, burada okunmuyordu — kuyruk
    // 20'şer dönüyor, panel 50'şer sayfalıyor ve aradaki sorular atlanıyordu.
    @Query('pageSize') pageSize?: string,
  ) {
    if (sourceKind !== undefined && !kaynakTuruMu(sourceKind)) {
      throw new BadRequestException('sourceKind: gercek | turetim | ai | yok');
    }
    return this.questions.list({
      status,
      topicId,
      search,
      sourceKind: sourceKind as KaynakTuru | undefined,
      page: page ? Number(page) : undefined,
      pageSize: pageSize ? Number(pageSize) : undefined,
    });
  }

  @Get('questions/:id')
  @Roles('admin', 'editor')
  questionDetail(@Param('id', ParseUUIDPipe) id: string) {
    return this.questions.detail(id);
  }

  @Post('questions')
  @Roles('admin', 'editor')
  createQuestion(@CurrentUser() actor: AuthenticatedUser, @Body() dto: UpsertQuestionDto) {
    return this.questions.create(actor, dto);
  }

  @Patch('questions/:id')
  @Roles('admin', 'editor')
  updateQuestion(
    @CurrentUser() actor: AuthenticatedUser,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpsertQuestionDto,
  ) {
    return this.questions.update(actor, id, dto);
  }

  // Toplu içe aktarma (Doc 9 §4.4 + Doc 20): CSV/XLSX/PDF → in_review kuyruğu.
  // Sorular satır başına konuya atanır (moduleId kapsamında). dryRun=1 →
  // önizleme + konu önerisi (yazmaz). Gerçek aktarımda `assignments` (multipart
  // metin alanı, JSON: rowNo→topicId) tüm geçerli satırları kapsamalı.
  @Post('questions/import')
  @Roles('admin', 'editor')
  @UseInterceptors(FileInterceptor('file', { limits: { fileSize: 10 * 1024 * 1024 } }))
  importQuestions(
    @CurrentUser() actor: AuthenticatedUser,
    @UploadedFile() file: Express.Multer.File | undefined,
    @Query('moduleId', ParseUUIDPipe) moduleId: string,
    @Query('dryRun') dryRun?: string,
    @Query('skipErrors') skipErrors?: string,
    @Query('source') source?: string,
    @Body('assignments') assignments?: string,
    @Body('excluded') excluded?: string,
  ) {
    if (!file?.buffer?.length) {
      throw new BadRequestException('Dosya yüklenmedi (CSV, XLSX veya PDF bekleniyor).');
    }
    const filename = file.originalname ?? 'import.csv';
    if (dryRun === '1' || dryRun === 'true') {
      return this.questions.previewImport({ moduleId, file: file.buffer, filename });
    }
    let parsed: Record<number, string> = {};
    if (assignments) {
      try {
        parsed = JSON.parse(assignments) as Record<number, string>;
      } catch {
        throw new BadRequestException('Konu atamaları (assignments) çözümlenemedi.');
      }
    }
    let excludedRows: number[] = [];
    if (excluded) {
      try {
        excludedRows = JSON.parse(excluded) as number[];
      } catch {
        throw new BadRequestException('Çıkarılan sorular (excluded) çözümlenemedi.');
      }
    }
    return this.questions.import(actor, {
      moduleId,
      file: file.buffer,
      filename,
      assignments: parsed,
      excluded: excludedRows,
      skipErrors: skipErrors === '1' || skipErrors === 'true',
      sourceLabel: source,
    });
  }

  // Toplu konu değiştir (Doc 20 §3): sınıflandırma düzeltmesi / soru taşıma.
  @Post('questions/bulk-set-topic')
  @Roles('admin', 'editor')
  bulkSetTopic(
    @CurrentUser() actor: AuthenticatedUser,
    @Body() body: { questionIds?: string[]; topicId?: string },
  ) {
    if (!Array.isArray(body.questionIds) || body.questionIds.length === 0) {
      throw new BadRequestException('En az bir soru seçilmeli (questionIds).');
    }
    if (!body.topicId) throw new BadRequestException('Hedef konu gerekli (topicId).');
    return this.questions.bulkSetTopic(actor, {
      questionIds: body.questionIds,
      topicId: body.topicId,
    });
  }

  @Post('questions/:id/submit')
  @Roles('admin', 'editor')
  submitQuestion(@CurrentUser() actor: AuthenticatedUser, @Param('id', ParseUUIDPipe) id: string) {
    return this.questions.submitForReview(actor, id);
  }

  // Onay kuyruğu özeti: konu bazında bekleyen sayılar (panel kartları).
  @Get('review/summary')
  @Roles('admin', 'editor')
  reviewSummary() {
    return this.questions.reviewSummary();
  }

  // Toplu onay — YALNIZCA admin (Doc 9 §4.1). Konudaki tüm in_review sorular.
  @Post('questions/bulk-approve')
  @Roles('admin')
  bulkApprove(
    @CurrentUser() actor: AuthenticatedUser,
    // topicId opsiyonel: verilirse o konu, verilmezse TÜM kuyruk onaylanır.
    @Body('topicId', new ParseUUIDPipe({ optional: true })) topicId?: string,
  ) {
    return this.questions.bulkApprove(actor, topicId);
  }

  // Toplu RET — YALNIZCA admin; yalnız in_review sürümler draft'a döner.
  @Post('questions/bulk-reject')
  @Roles('admin')
  bulkReject(
    @CurrentUser() actor: AuthenticatedUser,
    @Body('topicId', new ParseUUIDPipe({ optional: true })) topicId?: string,
    @Body('note') note?: string,
  ) {
    return this.questions.bulkReject(actor, topicId, note);
  }

  // Açıklamayı yerinde güncelle (bildirim akışı) — yalnız admin.
  @Patch('questions/:id/explanation')
  @Roles('admin')
  updateExplanation(
    @CurrentUser() actor: AuthenticatedUser,
    @Param('id', ParseUUIDPipe) id: string,
    @Body('explanation') explanation?: string,
  ) {
    return this.questions.updateExplanation(actor, id, explanation ?? '');
  }

  // Onay/ret YALNIZCA admin — mevzuat güvencesi (Doc 9 §4.3).
  @Post('questions/:id/approve')
  @Roles('admin')
  approveQuestion(@CurrentUser() actor: AuthenticatedUser, @Param('id', ParseUUIDPipe) id: string) {
    return this.questions.approve(actor, id);
  }

  @Post('questions/:id/reject')
  @Roles('admin')
  rejectQuestion(
    @CurrentUser() actor: AuthenticatedUser,
    @Param('id', ParseUUIDPipe) id: string,
    @Body('note') note?: string,
  ) {
    return this.questions.reject(actor, id, note);
  }

  @Post('questions/:id/archive')
  @Roles('admin')
  archiveQuestion(@CurrentUser() actor: AuthenticatedUser, @Param('id', ParseUUIDPipe) id: string) {
    return this.questions.archive(actor, id);
  }

  // ── Resmî madde metni (Madde Atlası içerik hattı — Doc 25 §4 adım 3) ──
  // Kanun listesi + kapsama (worklist): hangi kanunda kaç madde metni eksik.
  @Get('law-articles/laws')
  @Roles('admin', 'editor')
  lawArticleLaws() {
    return this.lawArticles.laws();
  }

  // Tüm kanunlar (soru etiketi şartı yok) — "madde no ile ekle" için seçici.
  @Get('law-articles/all-laws')
  @Roles('admin', 'editor')
  lawArticleAllLaws(@Query('search') search?: string) {
    return this.lawArticles.allLaws(search);
  }

  // Bir kanunun maddeleri (etiketli sorular ∪ girilmiş metinler).
  @Get('law-articles')
  @Roles('admin', 'editor')
  lawArticleList(@Query('topicId', ParseUUIDPipe) topicId: string) {
    return this.lawArticles.articles(topicId);
  }

  // Metin oluştur/güncelle — (topicId, articleNo) anahtarıyla upsert; taslak.
  @Patch('law-articles')
  @Roles('admin', 'editor')
  upsertLawArticle(@CurrentUser() actor: AuthenticatedUser, @Body() dto: UpsertLawArticleDto) {
    return this.lawArticles.upsert(actor, dto);
  }

  // Toplu içe aktarma: mevzuat.gov.tr resmî PDF'i yükle → tüm maddeler otomatik.
  // dryRun=1 önizleme (yazmaz). all=1 tüm maddeler (soru etiketi şartsız).
  // publish=1 doğrudan yayınla (YALNIZ admin — serviste denetlenir).
  @Post('law-articles/import')
  @Roles('admin', 'editor')
  @UseInterceptors(FileInterceptor('file', { limits: { fileSize: 20 * 1024 * 1024 } }))
  importLawPdf(
    @CurrentUser() actor: AuthenticatedUser,
    @UploadedFile() file: Express.Multer.File | undefined,
    @Query('topicId', ParseUUIDPipe) topicId: string,
    @Query('dryRun') dryRun?: string,
    @Query('all') all?: string,
    @Query('publish') publish?: string,
    @Query('force') force?: string,
    @Body('sourceUrl') sourceUrl?: string,
    @Body('effectiveInfo') effectiveInfo?: string,
  ) {
    if (!file?.buffer?.length) {
      throw new BadRequestException('Dosya yüklenmedi (mevzuat.gov.tr PDF bekleniyor).');
    }
    const isTrue = (v?: string) => v === '1' || v === 'true';
    return this.lawArticles.importPdf(actor, topicId, {
      buffer: file.buffer,
      filename: file.originalname ?? 'law.pdf',
      all: isTrue(all),
      publish: isTrue(publish),
      force: isTrue(force),
      dryRun: isTrue(dryRun),
      sourceUrl,
      effectiveInfo,
    });
  }

  // Yayın YALNIZCA admin — mevzuat güvencesi (soru onayıyla aynı ilke).
  @Post('law-articles/:id/publish')
  @Roles('admin')
  publishLawArticle(
    @CurrentUser() actor: AuthenticatedUser,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.lawArticles.publish(actor, id);
  }

  @Post('law-articles/:id/unpublish')
  @Roles('admin')
  unpublishLawArticle(
    @CurrentUser() actor: AuthenticatedUser,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.lawArticles.unpublish(actor, id);
  }

  @Delete('law-articles/:id')
  @Roles('admin')
  deleteLawArticle(
    @CurrentUser() actor: AuthenticatedUser,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.lawArticles.remove(actor, id);
  }

  // ── Kullanıcılar (yalnızca admin — editor kullanıcı verisi göremez) ──
  @Get('users')
  @Roles('admin')
  listUsers(@Query('search') search?: string, @Query('page') page?: string) {
    return this.users.list({ search, page: page ? Number(page) : undefined });
  }

  @Get('users/:id')
  @Roles('admin')
  userDetail(@Param('id', ParseUUIDPipe) id: string) {
    return this.users.detail(id);
  }

  @Post('users/:id/status')
  @Roles('admin')
  setUserStatus(
    @CurrentUser() actor: AuthenticatedUser,
    @Param('id', ParseUUIDPipe) id: string,
    @Body('status') status: 'active' | 'suspended',
  ) {
    return this.users.setStatus(actor, id, status);
  }

  @Post('users/:id/premium')
  @Roles('admin')
  setUserPremium(
    @CurrentUser() actor: AuthenticatedUser,
    @Param('id', ParseUUIDPipe) id: string,
    @Body('isPremium') isPremium: boolean,
    @Body('validUntil') validUntil?: string,
  ) {
    return this.users.setPremium(actor, id, isPremium, validUntil);
  }

  // ── Soru hata bildirimleri (içerik işi → admin + editor) ──
  @Get('reports')
  @Roles('admin', 'editor')
  listReports(
    @Query('status') status?: 'open' | 'resolved' | 'dismissed',
    @Query('page') page?: string,
  ) {
    return this.reports.adminList(status ?? 'open', page ? Number(page) : 1);
  }

  @Post('reports/:id/status')
  @Roles('admin', 'editor')
  setReportStatus(
    @CurrentUser() actor: AuthenticatedUser,
    @Param('id', ParseUUIDPipe) id: string,
    @Body('status') status: 'resolved' | 'dismissed',
  ) {
    if (status !== 'resolved' && status !== 'dismissed') {
      throw new BadRequestException("status 'resolved' veya 'dismissed' olmalı.");
    }
    return this.reports.setStatus(actor, id, status);
  }

  // ── Audit log (yalnızca admin) ──
  @Get('audit')
  @Roles('admin')
  auditList(@Query('page') page?: string) {
    return this.audit.list(page ? Number(page) : 1);
  }

  /// Doc 57: mağaza değerlendirme hunisi — platform × an × sonuç (son N gün, varsayılan 30).
  @Get('review-prompts/summary')
  @Roles('admin')
  reviewPromptSummary(@Query('days') days?: string) {
    const n = Math.min(365, Math.max(1, Number(days) || 30));
    return this.reviewPrompts.summary(n);
  }
}
