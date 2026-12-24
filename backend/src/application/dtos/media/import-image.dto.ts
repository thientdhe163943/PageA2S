import { IsString, MaxLength } from 'class-validator';

export class ImportImageRequestDto {
  @IsString()
  @MaxLength(4000)
  url: string;
}
