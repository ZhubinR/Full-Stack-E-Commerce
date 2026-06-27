import { Prisma } from '@prisma/client';

//eslint-disable-next-line
export type IAddress = Prisma.UserAddressGetPayload<{}>;

export type IAddressResponse = Prisma.UserAddressGetPayload<{
  include: {
    provinces: {
      select: {
        value: true;
      };
    };
    cities: {
      select: {
        value: true;
      };
    };
  };
}>;
