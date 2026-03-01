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
    return this.bootmarkService.createBookMark(body);
  }

  @Get()
  findAll() {
    return this.bootmarkService.findAllBookMarks();
  }

  @Get(':id')
  findOne(@Param('id' , ParseObjectIdPipe) id: string) {
    return this.bootmarkService.findOneBookMark(id);
  }

  @Patch(':id')
  update(@Param('id', ParseObjectIdPipe) id: string, @Body() body: UpdateBookMark) {
    return this.bootmarkService.updateBookMark(id, body);
  }

  @Delete(':id')
  delete(@Param('id', ParseObjectIdPipe) id: string) {
    return this.bootmarkService.deleteBookMark(id);
  }
}