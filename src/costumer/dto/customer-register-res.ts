import { ApiProperty } from '@nestjs/swagger';
import { AddressRegisterRespDto } from './address-register-req';

export class CustomerRegisterRespDto {
  @ApiProperty()
  id?: string;
  @ApiProperty()
  name?: string;
  @ApiProperty()
  createdAt?: Date;
  @ApiProperty()
  updatedAt?: Date;
  @ApiProperty()
  addressList?: AddressRegisterRespDto[];
  constructor(partial: Partial<CustomerRegisterRespDto>) {
    Object.assign(this, partial);
  }
}
