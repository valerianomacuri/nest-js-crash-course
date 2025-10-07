import { Type } from 'class-transformer';
import { IsNumber, IsString } from 'class-validator';

export class CreateProductDto {
  @IsString()
  name: string;

  @IsString()
  // @IsOptional()
  description: string;

  @IsNumber()
  @Type(() => Number)
  price: number;
}
