import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsNotEmpty, IsString } from 'class-validator';

export class AddressRegisterReqDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  addressLine: string;

  @ApiProperty()
  @IsBoolean()
  @IsNotEmpty()
  isPrimary: boolean;

  @ApiProperty()
  @IsString()
  costumerId?: string;

  @ApiProperty()
  @IsString()
  alias?: string;
}

export class AddressRegisterRespDto {
  id?: string;
  addressLine?: string;
  isPrimary?: boolean;
  alias?: string;
  costumerId?: string;
  createdAt?: Date;
  updatedAt?: Date;

  constructor(partial: Partial<AddressRegisterRespDto>) {
    Object.assign(this, partial);
  }
}
