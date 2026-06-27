// @/actions/admin/orders.ts

'use server';

import db from '@/lib/db';
import Kavenegar from 'kavenegar';
import { AuthCheckerByRole } from '../auth';
import { format } from 'date-fns-jalali';
import type { OrderStatusEnum } from '@prisma/client';

interface GetOrdersFilters {
  search?: string;
  orderStatus?: string; // comma-separated statuses
  startDate?: string;
  endDate?: string;
}

/**
 * Get all orders with optional filters
 */
export async function AdminGetOrders(filters?: GetOrdersFilters) {
  try {
    await AuthCheckerByRole('ADMIN');

    // Build where clause based on filters
    const where: Record<string, any> = {};

    // Filter by order status (multiple)
    if (filters?.orderStatus) {
      const statuses = filters.orderStatus.split(',').filter(Boolean);
      if (statuses.length > 0) {
        where.orderStatus = {
          in: statuses as OrderStatusEnum[],
        };
      }
    }

    // Filter by date range
    if (filters?.startDate || filters?.endDate) {
      where.createdAt = {};
      if (filters.startDate) {
        where.createdAt.gte = new Date(filters.startDate);
      }
      if (filters.endDate) {
        const endDateTime = new Date(filters.endDate);
        endDateTime.setHours(23, 59, 59, 999);
        where.createdAt.lte = endDateTime;
      }
    }

    // Filter by search term (user name, mobile, tracking code)
    if (filters?.search?.trim()) {
      where.OR = [
        {
          followUpCode: {
            contains: filters.search,
            mode: 'insensitive' as const,
          },
        },
        {
          user: {
            OR: [
              {
                firstName: {
                  contains: filters.search,
                  mode: 'insensitive' as const,
                },
              },
              {
                lastName: {
                  contains: filters.search,
                  mode: 'insensitive' as const,
                },
              },
              {
                mobile: {
                  contains: filters.search,
                  mode: 'insensitive' as const,
                },
              },
            ],
          },
        },
      ];
    }

    const orders = await db.order.findMany({
      where,
      orderBy: {
        createdAt: 'desc',
      },
      include: {
        user: {
          select: {
            firstName: true,
            lastName: true,
            mobile: true,
          },
        },
      },
    });

    return {
      success: true,
      data: orders,
    };
  } catch (error) {
    console.error('AdminGetOrders error:', error);
    return {
      success: false,
      message: 'خطا در دریافت اطلاعات سفارشات!',
    };
  }
}

interface IOrderNotification {
  followUpCode: string;
  createdAt: Date;
  mobile: string;
}

/**
 * Send SMS notification to admin
 */
export async function AdminOrderNotification({
  followUpCode,
  createdAt,
  mobile,
}: IOrderNotification): Promise<{ success: boolean; message?: string }> {
  try {
    const jalaliDate = format(createdAt, 'HH:mm');

    const smsAPI = Kavenegar.KavenegarApi({
      apikey: process.env.KAVENEGAR_API_KEY as string,
    });

    return new Promise((resolve) => {
      smsAPI.VerifyLookup(
        {
          receptor: process.env.ADMIN_MOBILE as string,
          token: followUpCode,
          token2: jalaliDate,
          token3: mobile,
          template: 'adminOrderNotification',
        },
        (response: unknown, status: number) => {
          if (!response || status !== 200) {
            resolve({
              success: false,
              message: 'خطا در ارسال پیامک! بعدا تلاش کنید',
            });
            return;
          }
          resolve({ success: true });
        },
      );
    });
  } catch (error) {
    console.error('AdminOrderNotification error:', error);
    return {
      success: false,
      message: 'خطا در ارسال اطلاع رسانی!',
    };
  }
}

/**
 * Get single order by ID with full details including variants
 * ✅ بهبود شده برای variant
 */
export async function AdminGetOrderById(id: string) {
  try {
    await AuthCheckerByRole('ADMIN');

    const order = await db.order.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            firstName: true,
            lastName: true,
            mobile: true,
          },
        },
        address: {
          include: {
            cities: {
              select: {
                id: true,
                label: true,
                value: true,
                province_id: true,
                province_value: true,
              },
            },
            provinces: {
              select: {
                id: true,
                label: true,
                value: true,
              },
            },
          },
        },
        items: {
          select: {
            id: true,
            quantity: true,
            price: true,
            variant: true, // ✅ این raw JSON است - Prisma بطور خودکار parse نمی‌کند
            createdAt: true,
            updatedAt: true,
            product: {
              select: {
                id: true,
                title: true,
                slug: true,
                thumbnail: true,
                brandId: true,
                categoryId: true,
                isAvailable: true,
              },
            },
          },
        },
      },
    });

    if (!order?.userId) {
      return {
        success: false,
        message: 'سفارشی پیدا نشد!',
        order: null,
        totalOrders: 0,
      };
    }

    // Get total order count for this user
    const totalOrders = await db.user.findUnique({
      where: { id: order.userId },
      select: {
        _count: {
          select: {
            orders: true,
          },
        },
      },
    });

    return {
      success: true,
      order,
      totalOrders: totalOrders?._count.orders ? totalOrders._count.orders - 1 : 0,
    };
  } catch (error) {
    console.error('AdminGetOrderById error:', error);
    return {
      success: false,
      message: 'خطا در دریافت اطلاعات سفارش!',
      order: null,
      totalOrders: 0,
    };
  }
}

/**
 * Update order status
 */
export async function AdminUpdateOrderStatus(
  orderId: string,
  statusEnum: OrderStatusEnum,
): Promise<{ success: boolean; message: string }> {
  try {
    await AuthCheckerByRole('ADMIN');

    const updateOrder = await db.order.update({
      where: { id: orderId },
      data: {
        orderStatus: statusEnum,
      },
    });

    if (!updateOrder) {
      return {
        success: false,
        message: 'خطا در ویرایش اطلاعات سفارش!',
      };
    }

    return {
      success: true,
      message: 'اطلاعات سفارش با موفقیت برروز شد!',
    };
  } catch (error) {
    console.error('AdminUpdateOrderStatus error:', error);
    return {
      success: false,
      message: 'خطا در ویرایش اطلاعات سفارش!',
    };
  }
}

/**
 * Delete order
 */
export async function AdminDeleteOrder(
  orderId: string,
): Promise<{ success: boolean; message: string }> {
  try {
    await AuthCheckerByRole('ADMIN');

    const order = await db.order.delete({
      where: { id: orderId },
    });

    if (!order) {
      return {
        success: false,
        message: 'سفارش یافت نشد!',
      };
    }

    return {
      success: true,
      message: 'سفارش با موفقیت حذف شد!',
    };
  } catch (error) {
    console.error('AdminDeleteOrder error:', error);
    return {
      success: false,
      message: 'خطا در حذف سفارش!',
    };
  }
}
