import { Global, Module, Provider, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import mongoose from 'mongoose';

const logger = new Logger('Database');

export const databaseProviders: Provider[] = [
  {
    provide: 'DATABASE_CONNECTION',
    inject: [ConfigService],
    useFactory: async (
      configService: ConfigService,
    ): Promise<typeof mongoose> => {
      const mongoUri = configService.get<string>('MONGO_URI');

      if (!mongoUri) {
        throw new Error('MONGO_URI is not defined in environment variables');
      }

      try {
        const connection = await mongoose.connect(mongoUri);
         logger.log('MongoDB connection established successfully');

        return connection;
      } catch (error) {
        logger.error('MongoDB connection failed', error);
        throw error;
      }
    },
  },
];

@Global()
@Module({
  providers: [...databaseProviders],
  exports: [...databaseProviders],
})
export class DatabaseModule { }