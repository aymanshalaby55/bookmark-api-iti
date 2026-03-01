import { Module } from '@nestjs/common';
import { BootmarkService } from './bootmark.service';
import { BootmarkController } from './bootmark.controller';
import { bookmarkProviders } from './bootmark.provider';

@Module({
  providers: [BootmarkService , ...bookmarkProviders],
  controllers: [BootmarkController]
})
export class BootmarkModule {}
