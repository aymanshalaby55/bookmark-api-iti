// bootmark.controller.ts
import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { BootmarkService } from './bootmark.service';
import { UpdateBookMark } from './dto/updateBookMark.dto';
import { CreatBookMark } from './dto/createBookMark.dto';
import { ParseObjectIdPipe } from 'src/shared/pipes/objectId.pipe';

@Controller('bootmark')
export class BootmarkController {
  constructor(private readonly bootmarkService: BootmarkService) {}

  @Post()
  create(@Body() body: CreatBookMark) {
    return this.bootmarkService.create(body);
  }

  @Get()
  findAll() {
    return this.bootmarkService.findAll();
  }

  @Get(':id')
  findOne(@Param('id' , ParseObjectIdPipe) id: string) {
    return this.bootmarkService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseObjectIdPipe) id: string, @Body() body: UpdateBookMark) {
    return this.bootmarkService.update(id, body);
  }

  @Delete(':id')
  remove(@Param('id', ParseObjectIdPipe) id: string) {
    return this.bootmarkService.remove(id);
  }
}