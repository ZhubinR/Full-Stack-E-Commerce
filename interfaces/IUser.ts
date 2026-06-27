import { Prisma } from '@/prisma/generated/client';

export type ILoginSchema = {
  email: string;
  password: string;
};

export type IDefaultUser = Prisma.UserGetPayload<{}>;

export type IUserAddress = Prisma.UserAddressGetPayload<{}>;

export type IOrder = Prisma.OrderGetPayload<{}>;
export type IAdminOrders = Prisma.OrderGetPayload<{
  include: {
    user: {
      select: {
        firstName: true;
        lastName: true;
        mobile: true;
      };
    };
  };
}>;

export type IOrderItem = Prisma.OrderGetPayload<{}>;

export type IUserOrders = Prisma.OrderGetPayload<{
  where: {
    userId: {
      equals: string;
    };
  };
  include: {
    items: {
      include: {
        product: {
          select: {
            title: true;
            thumbnail: true;
          };
        };
      };
    };
    address: true;
  };
  orderBy: {
    createdAt: 'desc';
  };
}>;

export type ITicket = Prisma.TicketGetPayload<{}>;
export type ITicketReply = Prisma.TicketReplyGetPayload<{}>;
