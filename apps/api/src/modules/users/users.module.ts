import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { MevzuatMerkeziService } from './mevzuat-merkezi.service';
import { AppleRevokeService } from './apple-revoke.service';
import { PlanModule } from '../plan/plan.module';
import { DuelModule } from '../duel/duel.module';

@Module({
  // PlanModule: okuma süresi → plan kalemi (F8-A). DuelModule: sınav değişince düello temizliği.
  imports: [PlanModule, DuelModule],
  controllers: [UsersController],
  providers: [UsersService, MevzuatMerkeziService, AppleRevokeService],
})
export class UsersModule {}
