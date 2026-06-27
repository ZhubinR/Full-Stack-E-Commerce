import { Prisma } from '@/prisma/generated/client';

export type IMessage = Prisma.MessageGetPayload<{}>;
