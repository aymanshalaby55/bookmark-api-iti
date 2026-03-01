// bookmark.providers.ts
import { Provider } from '@nestjs/common';
import { Connection } from 'mongoose';
import { BookmarkSchema } from './schema/bookmark.schema';

export const bookmarkProviders: Provider[] = [
  {
    provide: 'BOOKMARK_MODEL',
    useFactory: (connection: Connection) =>
      connection.model('Bookmark', BookmarkSchema),
    inject: ['DATABASE_CONNECTION'],
  },
];