import { Prisma } from '@/prisma/generated/client';

export type IComment = Prisma.CommentGetPayload<{
  include: {
    articles: {
      select: {
        id: true;
        title: true;
        slug: true;
      };
    };
    product: {
      select: {
        id: true;
        title: true;
        slug: true;
      };
    };
    category: {
      select: {
        id: true;
        title: true;
        slug: true;
      };
    };
  };
}>;

export type IDefaultComment = Prisma.CommentGetPayload<{}>;
