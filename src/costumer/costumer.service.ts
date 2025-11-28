import { HttpException, Injectable } from '@nestjs/common';
import { ICostumerService } from './costumer.interface';
import { CustomerRegisterReqDto } from './dto/customer-register-req';
import { CustomerRegisterRespDto } from './dto/customer-register-res';
import { PrismaService } from 'src/prisma/prisma.service';
import { Costumer } from 'src/generated/prisma/client';
import {
  AddressRegisterReqDto,
  AddressRegisterRespDto,
} from './dto/address-register-req';
import { Address } from 'src/generated/prisma';

@Injectable()
export class CostumerService implements ICostumerService {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string): Promise<Costumer> {
    const costumer = await this.prisma.costumer.findUnique({
      where: { id },
      include: {
        addresses: true,
      },
    });

    if (!costumer) throw new Error('El cliente no existe.');

    return costumer;
  }

  async delete(id: string): Promise<boolean> {
    await this.findById(id);

    const response = await this.prisma.costumer.delete({
      where: { id },
    });

    console.log(response);

    return true;
  }
  async update(
    id: string,
    costumer: CustomerRegisterReqDto,
  ): Promise<Costumer> {
    await this.findById(id);

    return await this.prisma.costumer.update({
      where: { id },
      data: {
        name: costumer.name,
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
    const costumer = await this.findById(id);

    return (await this.prisma.$transaction(async (tx) => {
      if (address.isPrimary) {
        const primaryAddress = await tx.address.findFirst({
          where: {
            costumerId: costumer.id,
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
          costumerId: costumer.id,
        },
      });

      return newAddress;
    })) as Address;
  }

  async findAll(): Promise<Costumer[]> {
    return await this.prisma.costumer.findMany();
  }

  async create(
    customer: CustomerRegisterReqDto,
  ): Promise<CustomerRegisterRespDto> {
    const { name, identifier, addressList } = customer;

    if (!addressList || addressList.length === 0) {
      throw new HttpException('El cliente necesita al menos 1 dirección', 400);
    }

    return await this.prisma.$transaction(async (tx) => {
      const isCosutomerExists = await tx.costumer.findUnique({
        where: { identifier },
      });

      if (isCosutomerExists) {
        throw new HttpException('El cliente ya existe', 400);
      }

      const response = await tx.costumer.create({
        data: {
          name,
          identifier,
        },
      });

      for (const address of addressList) {
        const primaryAnddress = await tx.address.findFirst({
          where: {
            costumerId: response.id,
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
            costumerId: response.id,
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
              costumerId: response.id,
            },
          })
        ).map(
          (address) =>
            new AddressRegisterRespDto({
              id: address.id,
              addressLine: address.addressLine,
              isPrimary: address.isPrimary,
              alias: address.alias ?? '',
              costumerId: address.costumerId,
              createdAt: address.createdAt,
              updatedAt: address.updatedAt,
            }),
        ),
      });
    });
  }
}
