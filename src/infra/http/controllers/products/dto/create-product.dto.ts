import { ApiProperty } from '@nestjs/swagger';
import {
  IsBoolean,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
} from 'class-validator';

export class CreateProductBody {
  @ApiProperty()
  @IsUUID()
  @IsNotEmpty()
  environmentId: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  price: number;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  imageUrl?: string;

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  preparationTimeMinutes: number;

  @ApiProperty({ default: true })
  @IsBoolean()
  @IsOptional()
  active?: boolean;
}
