import { Costumer } from 'src/generated/prisma/client';
import { CustomerRegisterReqDto as CostomerReqDto } from './dto/customer-register-req';
import { CustomerRegisterRespDto as CustomerRespDto } from './dto/customer-register-res';
import {
  AddressRegisterReqDto as AddressReqDto,
  AddressRegisterRespDto as AddressRespDto,
} from './dto/address-register-req';
import { Address } from 'src/generated/prisma';

export interface ICostumerService {
  create(customer: CostomerReqDto): Promise<CustomerRespDto>;
  findAll(): Promise<Costumer[]>;
  findById(id: string): Promise<Costumer>;
  delete(id: string): Promise<boolean>;
  update(id: string, costumer: CostomerReqDto): Promise<Costumer>;
  addAddress(id: string, address: AddressReqDto): Promise<Address>;
}
