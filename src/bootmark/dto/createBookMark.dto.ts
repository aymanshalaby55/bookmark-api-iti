import {
  IsArray,
  IsNotEmpty,
  IsString,
  IsUrl,
} from 'class-validator';

export class CreatBookMark {
  @IsNotEmpty()
  @IsString()
  @IsUrl()
  url: string

  @IsNotEmpty()
  @IsString()
  title: string

  @IsNotEmpty()
  @IsString()
  description: string

  @IsArray()
  @IsString({ each: true })
  tags: [string]
}