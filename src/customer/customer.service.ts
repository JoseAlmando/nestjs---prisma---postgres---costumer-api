import { HttpException, Injectable } from '@nestjs/common';
import { ICustomerService } from './customer.interface';
import { CustomerRegisterReqDto } from './dto/customer-register-req';
import { CustomerRegisterRespDto } from './dto/customer-register-res';
import { PrismaService } from 'src/prisma/prisma.service';
import { Customer, Address } from 'src/generated/prisma/client';
import {
  AddressRegisterReqDto,
  AddressRegisterRespDto,
} from './dto/address-register-req';

@Injectable()
export class CustomerService implements ICustomerService {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string): Promise<Customer> {
    const customer = await this.prisma.customer.findUnique({
      where: { id },
      include: {
        addresses: true,
      },
    });

    if (!customer) throw new Error('El cliente no existe.');

    return customer;
  }

  async delete(id: string): Promise<boolean> {
    await this.findById(id);

    const response = await this.prisma.customer.delete({
      where: { id },
    });

    console.log(response);

    return true;
  }
  async update(
    id: string,
    customer: CustomerRegisterReqDto,
  ): Promise<Customer> {
    await this.findById(id);

    return await this.prisma.customer.update({
      where: { id },
      data: {
        name: customer.name,
      },
      include: {
        addresses: true,
      },
    });
  }
  async addAddress(
    id: string,
    address: AddressRegisterReqDto,
  ): Promise<Address> {
    const customer = await this.findById(id);

    return (await this.prisma.$transaction(async (tx) => {
      if (address.isPrimary) {
        const primaryAddress = await tx.address.findFirst({
          where: {
            customerId: customer.id,
            isPrimary: true,
          },
        });

        if (primaryAddress) {
          await tx.address.update({
            where: {
              id: primaryAddress.id,
            },
            data: {
              isPrimary: false,
            },
          });
        }
      }

      const newAddress = await tx.address.create({
        data: {
          addressLine: address.addressLine,
          isPrimary: address.isPrimary,
          alias: address.alias,
          customerId: customer.id,
        },
      });

      return newAddress;
    })) as Address;
  }

  async findAll(): Promise<Customer[]> {
    return await this.prisma.customer.findMany();
  }

  async create(
    customer: CustomerRegisterReqDto,
  ): Promise<CustomerRegisterRespDto> {
    const { name, identifier, addressList } = customer;

    if (!addressList || addressList.length === 0) {
      throw new HttpException('El cliente necesita al menos 1 dirección', 400);
    }

    return await this.prisma.$transaction(async (tx) => {
      const isCustomerExists = await tx.customer.findUnique({
        where: { identifier },
      });

      if (isCustomerExists) {
        throw new HttpException('El cliente ya existe', 400);
      }

      const response = await tx.customer.create({
        data: {
          name,
          identifier,
        },
      });

      for (const address of addressList) {
        const primaryAnddress = await tx.address.findFirst({
          where: {
            customerId: response.id,
            isPrimary: true,
          },
        });

        if (address.isPrimary && primaryAnddress?.isPrimary) {
          throw new HttpException(
            'Un cliente solo puede tener una dirección primaria',
            400,
          );
        }

        await tx.address.create({
          data: {
            addressLine: address.addressLine,
            isPrimary: address.isPrimary,
            customerId: response.id,
            alias: address.alias,
          },
        });
      }

      const { id, name: _name, createdAt, updatedAt } = response;
      return new CustomerRegisterRespDto({
        id,
        name: _name,
        createdAt,
        updatedAt,
        addressList: (
          await tx.address.findMany({
            where: {
              customerId: response.id,
            },
          })
        ).map(
          (address) =>
            new AddressRegisterRespDto({
              id: address.id,
              addressLine: address.addressLine,
              isPrimary: address.isPrimary,
              alias: address.alias ?? '',
              customerId: address.customerId,
              createdAt: address.createdAt,
              updatedAt: address.updatedAt,
            }),
        ),
      });
    });
  }
}
