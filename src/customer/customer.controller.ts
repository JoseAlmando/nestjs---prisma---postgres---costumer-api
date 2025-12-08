import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { CustomerService } from './customer.service';
import { CustomerRegisterRespDto } from './dto/customer-register-res';
import { CustomerRegisterReqDto } from './dto/customer-register-req';
import { Address } from 'src/generated/prisma/client';
import { AddressRegisterReqDto } from './dto/address-register-req';

@Controller('customer')
export class CustomerController {
  constructor(private readonly customerService: CustomerService) {}
  @Get()
  async findAll(): Promise<CustomerRegisterRespDto[]> {
    return await this.customerService.findAll();
  }
  @Get(':id')
  async findById(@Param('id') id: string): Promise<CustomerRegisterRespDto> {
    return await this.customerService.findById(id);
  }

  @Delete(':id')
  async delete(@Param('id') id: string): Promise<boolean> {
    return await this.customerService.delete(id);
  }

  @Post()
  async addCustomer(
    @Body() createCustomerDto: CustomerRegisterReqDto,
  ): Promise<CustomerRegisterRespDto> {
    return await this.customerService.create(createCustomerDto);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateCustomerDto: CustomerRegisterReqDto,
  ): Promise<CustomerRegisterRespDto> {
    return await this.customerService.update(id, updateCustomerDto);
  }

  @Post(':id/address')
  async addAddress(
    @Param('id') id: string,
    @Body() addressDto: AddressRegisterReqDto,
  ): Promise<Address> {
    return await this.customerService.addAddress(id, addressDto);
  }
}
