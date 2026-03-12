import {
  IsString,
  IsEmail,
  IsOptional,
  IsPhoneNumber,
} from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateProfileDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  firstName?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  lastName?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  phone?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  avatarUrl?: string;
}

export class CreateAddressDto {
  @IsString() fullName: string;
  @IsString() phone: string;
  @IsString() province: string;
  @IsString() district: string;
  @IsString() ward: string;
  @IsString() street: string;
  @IsOptional() isDefault?: boolean;
}
