import {
  IsArray,
  IsNotEmpty,
  IsString,
} from 'class-validator';

export class UpdateBookMark {
  @IsString()
  url: string

  @IsString()
  title: string

  @IsString()
  descrption: string

  @IsArray()
  tags: [string]
}