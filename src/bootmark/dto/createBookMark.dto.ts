import {
  IsArray,
  IsNotEmpty,
} from 'class-validator';

export class CreatBookMark {
  @IsNotEmpty()
  url: string

  @IsNotEmpty()
  title: string

  @IsNotEmpty()
  descrption: string

  @IsArray()
  tags: [string]
}