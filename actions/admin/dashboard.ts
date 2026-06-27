'use server';

import db from '@/lib/db';
import { AuthCheckerByRole } from '../auth';

export async function AdminGetStatus() {
  try {
    await AuthCheckerByRole('ADMIN');

    const articlesCount = await db.articles.count();
    const categoriesCount = await db.category.count();
    const productsCount = await db.product.count();
    const commentsCount = await db.comment.count();

    const orders = await db.order.findMany({
      where: {
        orderStatus: 'PROCESSING',
      },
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
      counts: {
        articles: articlesCount,
        categories: categoriesCount,
        products: productsCount,
        comments: commentsCount,
      },
      orders,
    };
  } catch (error: unknown) {
    console.log(error);
    return {
      success: false,
      message: 'خطایی رخ داد!',
    };
  }
}

export async function AdminGetOrdersCount() {
  try {
    await AuthCheckerByRole('ADMIN');

    const ordersCount = await db.order.count({
      where: {
        orderStatus: 'PROCESSING',
      },
    });

    return {
      success: true,
      ordersCount,
    };
  } catch (error: unknown) {
    console.log(error);
    return {
      success: false,
      message: 'خطایی رخ داد!',
    };
  }
}

export async function AdminGetRevenueData(
  period: '1week' | '1month' | '3months' | '6months' = '1month',
) {
  try {
    await AuthCheckerByRole('ADMIN');

    // محاسبه تاریخ شروع بر اساس دوره انتخابی
    const now = new Date();
    const startDate = new Date();

    switch (period) {
      case '1week':
        startDate.setDate(now.getDate() - 7);
        break;
      case '1month':
        startDate.setMonth(now.getMonth() - 1);
        break;
      case '3months':
        startDate.setMonth(now.getMonth() - 3);
        break;
      case '6months':
        startDate.setMonth(now.getMonth() - 6);
        break;
    }

    // دریافت تمام سفارشات تکمیل شده در بازه زمانی
    const orders = await db.order.findMany({
      where: {
        orderStatus: {
          in: ['DELIVERED', 'CONFIRMED'], // فقط سفارشات تکمیل شده
        },
        createdAt: {
          gte: startDate,
          lte: now,
        },
      },
      select: {
        id: true,
        grandTotal: true,
        createdAt: true,
      },
      orderBy: {
        createdAt: 'asc',
      },
    });

    // محاسبه کل درآمد
    const totalRevenue = orders.reduce((sum, order) => sum + order.grandTotal, 0);

    // محاسبه تعداد سفارشات
    const totalOrders = orders.length;

    // گروه‌بندی داده‌ها بر اساس روز
    const revenueByDate: { [key: string]: number } = {};
    const ordersByDate: { [key: string]: number } = {};

    orders.forEach((order) => {
      const dateKey = order.createdAt.toISOString().split('T')[0]; // YYYY-MM-DD
      revenueByDate[dateKey] = (revenueByDate[dateKey] || 0) + order.grandTotal;
      ordersByDate[dateKey] = (ordersByDate[dateKey] || 0) + 1;
    });

    // تبدیل به آرایه برای چارت
    const chartData = Object.keys(revenueByDate)
      .sort()
      .map((date) => ({
        date,
        revenue: revenueByDate[date],
        orders: ordersByDate[date],
      }));

    return {
      success: true,
      data: {
        totalRevenue,
        totalOrders,
        chartData,
        period,
      },
    };
  } catch (error: unknown) {
    console.log(error);
    return {
      success: false,
      message: 'خطا در دریافت داده‌های درآمد',
    };
  }
}
