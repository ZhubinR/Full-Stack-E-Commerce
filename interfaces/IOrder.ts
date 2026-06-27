import { Prisma } from '@prisma/client';

export type TPaymentVerification =
  | {
      status: number; // 100
      message: 'Paid' | string;
      cardHash: string;
      cardPan: string;
      refId: number;
      feeType: string;
      fee: number;
    }
  | undefined;

export type TOrderWithDetails = Prisma.OrderGetPayload<{
  include: {
    user: {
      select: {
        firstName: true;
        lastName: true;
        mobile: true;
      };
    };
    address: {
      include: {
        provinces: true;
        cities: true;
      };
    };
    items: {
      select: {
        id: true;
        quantity: true;
        price: true;
        variant: true;
        product: {
          select: {
            id: true;
            title: true;
            slug: true;
            thumbnail: true;
            brandId: true;
            categoryId: true;
            isAvailable: true;
          };
        };
      };
    };
  };
}>;
