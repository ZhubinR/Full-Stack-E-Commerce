import { Prisma } from '@/prisma/generated/client';

export type IArticle = Prisma.ArticlesGetPayload<{
  include: {
    _count: {
      select: {
        comments: true;
      };
    };
  };
}>;

export type IRelatedArticle = Prisma.ArticlesGetPayload<{
  take: 10;
  orderBy: {
    updatedAt: 'desc';
  };
  select: {
    id: true;
    title: true;
    googleTitle: true;
    slug: true;
    thumbnail: true;
    description: true;
    createdAt: true;
    updatedAt: true;
  };
}>;

export type IArticleNonContent = Omit<IArticle, 'content'>;
