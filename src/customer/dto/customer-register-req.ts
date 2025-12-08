import { ApiProperty } from '@nestjs/swagger';
import { IsString, ValidateNested, IsArray } from 'class-validator';
import { Type } from 'class-transformer';
import { AddressRegisterReqDto } from './address-register-req';

export class CustomerRegisterReqDto {
  @ApiProperty({ required: true })
  @IsString()
  name: string;

  @ApiProperty({ required: true })
  @IsString()
  identifier: string;

  @ApiProperty({ type: [AddressRegisterReqDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => AddressRegisterReqDto)
  addressList: AddressRegisterReqDto[];
}
