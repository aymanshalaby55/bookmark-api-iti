// bookmark.service.ts
import { ConflictException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Model } from 'mongoose';
import { UpdateBookMark } from './dto/updateBookMark.dto';
import { CreatBookMark } from './dto/createBookMark.dto';

@Injectable()
export class BootmarkService {
  constructor(
    @Inject('BOOKMARK_MODEL')
    private readonly bookmarkModel: Model<any>,
  ) { }

  async createBookMark(data: CreatBookMark) {
    const existing = await this.bookmarkModel.findOne({ url: data.url });
    if (existing) throw new ConflictException('Bookmark already exists');
    return this.bookmarkModel.create(data);
  }

  async findAllBookMarks() {
    return this.bookmarkModel.find();
  }

  async findOneBookMark(id: string) {
    const bookmark = await this.bookmarkModel.findById(id);
    if (!bookmark) throw new NotFoundException('Bookmark not found');
    return bookmark;
  }

  async updateBookMark(id: string, data: UpdateBookMark) {
    try {
      const updated = await this.bookmarkModel.findByIdAndUpdate(
        id,
        data,
        { new: true, runValidators: true }
      );

      if (!updated) {
        throw new NotFoundException('Bookmark not found');
      }

      return updated;
    } catch (error) {
      if (error.code === 11000) {
        throw new ConflictException('URL already exists');
      }
      throw error;
    }
  }

  async deleteBookMark(id: string) {
    const deleted = await this.bookmarkModel.findByIdAndDelete(id);
    if (!deleted) throw new NotFoundException('Bookmark not found');
    return { message: 'Bookmark deleted successfully' };
  }
}