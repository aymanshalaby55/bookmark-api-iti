import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { BootmarkModule } from './bootmark/bootmark.module';
import { MongooseModule } from '@nestjs/mongoose';
import { DatabaseModule } from './mongodb/mongodb.module';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [BootmarkModule, DatabaseModule, ConfigModule.forRoot({
    isGlobal: true,
  })],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
