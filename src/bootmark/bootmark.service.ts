// bookmark.service.ts
import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Model } from 'mongoose';
import { UpdateBookMark } from './dto/updateBookMark.dto';
import { CreatBookMark } from './dto/createBookMark.dto';

@Injectable()
export class BootmarkService {
  constructor(
    @Inject('BOOKMARK_MODEL')
    private readonly bookmarkModel: Model<any>,
  ) { }

  async create(data: CreatBookMark) {
    return this.bookmarkModel.create(data);
  }

  async findAll() {
    return this.bookmarkModel.find();
  }

  async findOne(id: string) {
    const bookmark = await this.bookmarkModel.findById(id);
    if (!bookmark) throw new NotFoundException('Bookmark not found');
    return bookmark;
  }

  async update(id: string, data: UpdateBookMark) {
    const updated = await this.bookmarkModel.findByIdAndUpdate(id, data, {
      new: true,
    });
    if (!updated) throw new NotFoundException('Bookmark not found');
    return updated;
  }

  async remove(id: string) {
    const deleted = await this.bookmarkModel.findByIdAndDelete(id);
    if (!deleted) throw new NotFoundException('Bookmark not found');
    return { message: 'Bookmark deleted successfully' };
  }
}