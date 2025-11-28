import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { CostumerService } from './costumer.service';
import { CustomerRegisterRespDto } from './dto/customer-register-res';
import { CustomerRegisterReqDto } from './dto/customer-register-req';
import { Address } from 'src/generated/prisma';
import { AddressRegisterReqDto } from './dto/address-register-req';

@Controller('costumer')
export class CostumerController {
  constructor(private readonly costumerService: CostumerService) {}
  @Get()
  async findAll(): Promise<CustomerRegisterRespDto[]> {
    return await this.costumerService.findAll();
  }
  @Get(':id')
  async findById(@Param('id') id: string): Promise<CustomerRegisterRespDto> {
    return await this.costumerService.findById(id);
  }

  @Delete(':id')
  async delete(@Param('id') id: string): Promise<boolean> {
    return await this.costumerService.delete(id);
  }

  @Post()
  async addCustomer(
    @Body() createCustomerDto: CustomerRegisterReqDto,
  ): Promise<CustomerRegisterRespDto> {
    return await this.costumerService.create(createCustomerDto);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateCustomerDto: CustomerRegisterReqDto,
  ): Promise<CustomerRegisterRespDto> {
    return await this.costumerService.update(id, updateCustomerDto);
  }

  @Post(':id/address')
  async addAddress(
    @Param('id') id: string,
    @Body() addressDto: AddressRegisterReqDto,
  ): Promise<Address> {
    return await this.costumerService.addAddress(id, addressDto);
  }
}
