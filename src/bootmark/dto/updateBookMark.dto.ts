import {
  IsArray,
  IsOptional,
  IsString,
  IsUrl,
} from 'class-validator';

export class UpdateBookMark {
  @IsOptional()
  @IsString()
  @IsUrl()
  url: string

  @IsOptional()
  @IsString()
  title: string

  @IsOptional()
  @IsString()
  description: string

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags: [string]
}