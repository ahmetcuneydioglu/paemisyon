import {
  BadRequestException,
  Body,
  Controller,
  Get,
  HttpCode,
  Param,
  ParseUUIDPipe,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { CurrentUser } from '../../auth/decorators/current-user.decorator';
import { Roles } from '../../auth/decorators/roles.decorator';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../../auth/guards/roles.guard';
import type { AuthenticatedUser } from '../../auth/auth.types';
import { AdminDuelService } from './admin-duel.service';

const DURUMLAR = ['open', 'resolved', 'dismissed'] as const;

/**
 * /admin/duel — Düello şikâyetleri (Doc 59 §13). Kullanıcı verisine dokunan işlemler (salon adını
 * kaldırma, kullanıcı adını sıfırlama) yalnız admin; editor listeler ve kapatır.
 */
@Controller('admin/duel')
@UseGuards(JwtAuthGuard, RolesGuard)
export class AdminDuelController {
  constructor(private readonly duel: AdminDuelService) {}

  @Get('reports')
  @Roles('admin', 'editor')
  reports(@Query('status') status?: string, @Query('page') page?: string) {
    const s = DURUMLAR.find((d) => d === status) ?? 'open';
    return this.duel.reportsList(s, Math.max(1, Number(page) || 1));
  }

  @Post('reports/:id/status')
  @HttpCode(200)
  @Roles('admin', 'editor')
  setStatus(
    @CurrentUser() actor: AuthenticatedUser,
    @Param('id', ParseUUIDPipe) id: string,
    @Body('status') status: string,
  ) {
    if (status !== 'resolved' && status !== 'dismissed')
      throw new BadRequestException('Geçersiz durum.');
    return this.duel.setReportStatus(actor, id, status);
  }

  @Post('reports/:id/clear-room-name')
  @HttpCode(200)
  @Roles('admin')
  clearRoomName(@CurrentUser() actor: AuthenticatedUser, @Param('id', ParseUUIDPipe) id: string) {
    return this.duel.clearRoomName(actor, id);
  }

  @Post('reports/:id/reset-player-name')
  @HttpCode(200)
  @Roles('admin')
  resetPlayerName(@CurrentUser() actor: AuthenticatedUser, @Param('id', ParseUUIDPipe) id: string) {
    return this.duel.resetPlayerName(actor, id);
  }
}
