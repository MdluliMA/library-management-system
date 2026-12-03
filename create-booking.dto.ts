import { IsDateString, IsInt, Min } from 'class-validator';
import { Type } from 'class-transformer';
export class CreateBookingDto {
  @Type(() => Number) @IsInt() @Min(1) spaceId!: number;
  @IsDateString() date!: string;
  @IsDateString() startTime!: string;
  @IsDateString() endTime!: string;
}
