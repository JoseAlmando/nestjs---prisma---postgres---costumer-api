import { Customer, Address } from 'src/generated/prisma/client';
import { CustomerRegisterReqDto as CustomerReqDto } from './dto/customer-register-req';
import { CustomerRegisterRespDto as CustomerRespDto } from './dto/customer-register-res';
import {
  AddressRegisterReqDto as AddressReqDto,
  AddressRegisterRespDto as AddressRespDto,
} from './dto/address-register-req';

export interface ICustomerService {
  create(customer: CustomerReqDto): Promise<CustomerRespDto>;
  findAll(): Promise<Customer[]>;
  findById(id: string): Promise<Customer>;
  delete(id: string): Promise<boolean>;
  update(id: string, customer: CustomerReqDto): Promise<Customer>;
  addAddress(id: string, address: AddressReqDto): Promise<Address>;
}
