import { Prisma } from '@/prisma/generated/client';

export type IBrand = Prisma.BrandGetPayload<{}>;

export type IBrandNonContent = Omit<IBrand, 'content'>;
