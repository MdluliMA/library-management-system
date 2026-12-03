import { ArrayMinSize, IsArray, IsInt, ArrayUnique } from 'class-validator';
import { Type } from 'class-transformer';
export class CreateBorrowRequestDto {
  @IsArray() @ArrayMinSize(1) @ArrayUnique() @Type(() => Number)
  @IsInt({ each: true }) bookIds!: number[];
}
