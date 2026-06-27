'use server';

import { AdminOrderNotification } from './admin/orders';
import { AuthCheckerByRole } from './auth';
import db from '@/lib/db';
import { BuyerOrderNotification } from './user/orders';
import type { TPaymentVerification } from '@/interfaces/IOrder';
import type { IVariant } from '@/utils/VarientHelper';

const ZARINPAL_MERCHANT_ID = process.env.ZARINPAL_MERCHANT_ID || 'test';
const ZARINPAL_SANDBOX = process.env.NODE_ENV !== 'production';
const ZARINPAL_CALLBACK_URL = `${process.env.NEXT_PUBLIC_URL}/payment/verify`;

export interface IPaymentRequestData {
  amount: number; // در تومان
  description: string;
  customerInfo: {
    firstName: string;
    lastName: string;
    email?: string;
    mobile: string;
    addressDetail: string;
    city: string;
    postalCode: string;
    notes?: string;
  };
  cartItems: Array<{
    productId: string;
    quantity: number;
    price: number;
  }>;
  addressId: string | undefined;
}

interface PaymentResponse {
  success: boolean;
  message?: string;
  url?: string;
  authority?: string;
  orderId?: string;
}

interface PaymentVerificationResponse {
  success: boolean;
  message: string;
  status?: number;
}

/**
 * Type guard for variant validation
 */
function isValidVariant(variant: unknown): variant is IVariant {
  if (!variant || typeof variant !== 'object') return false;

  const v = variant as Record<string, unknown>;

  return (
    typeof v.options === 'object' &&
    v.options !== null &&
    typeof v.stock === 'number' &&
    (typeof v.price === 'string' || typeof v.price === 'number') &&
    typeof v.colors === 'object'
  );
}

/**
 * Create payment request and order
 */
export async function CreatePaymentRequest(data: IPaymentRequestData): Promise<PaymentResponse> {
  try {
    const auth = await AuthCheckerByRole('USER');

    if (!auth.decodedJWT?.userId) {
      return {
        success: false,
        message: 'کاربر احراز هویت نشده است',
      };
    }

    const userId = auth.decodedJWT.userId;

    // Fetch user's cart from database
    const userCart = await db.cart.findMany({
      where: { userId },
      select: {
        productId: true,
        quantity: true,
        price: true,
        variant: true,
        oldPrice: true,
      },
    });

    if (!userCart.length) {
      return {
        success: false,
        message: 'سبد خرید شما خالی است',
      };
    }

    // Validate and prepare cart items with variants
    const cartItemsWithVariants = userCart.map((item) => {
      let variant: IVariant | null = null;

      // Validate variant if exists
      if (item.variant && isValidVariant(item.variant)) {
        variant = item.variant as IVariant;
      }

      return {
        productId: item.productId,
        quantity: item.quantity,
        price: item.price,
        oldPrice: item.oldPrice || null,
        variant,
      };
    });

    // Update user information
    await db.user.update({
      where: { id: userId },
      data: {
        firstName: data.customerInfo.firstName,
        lastName: data.customerInfo.lastName,
      },
    });

    // Create order with items
    const order = await db.order.create({
      data: {
        orderStatus: 'PENDING',
        grandTotal: data.amount * 10, // Convert toman to rial
        shipPrice: 700000,
        addressId: data.addressId,
        notes: data.customerInfo.notes || null,
        discountPrice: 0,
        userId,
        items: {
          create: cartItemsWithVariants.map((item) => ({
            // productId: item.productId,
            quantity: item.quantity,
            price: item.price,
            variant: item.variant as any, // Prisma.JsonValue
            product: {
              connect: { id: item.productId }, // ✅ اینجا مهم است!
            },
          })),
        },
      },
    });

    // Initialize payment gateway
    const ZarinpalCheckout = require('zarinpal-checkout');
    const zarinpal = ZarinpalCheckout.create(ZARINPAL_MERCHANT_ID, ZARINPAL_SANDBOX, 'IRT');

    const paymentRequest = await zarinpal.PaymentRequest({
      Amount: data.amount,
      CallbackURL: `${ZARINPAL_CALLBACK_URL}?orderId=${order.id}`,
      Description: data.description,
      Email: data.customerInfo.email || '',
      Mobile: data.customerInfo.mobile,
    });

    if (paymentRequest.status === 100) {
      // Update order with payment authority
      await db.order.update({
        where: { id: order.id },
        data: {
          followUpCode: paymentRequest.authority,
        },
      });

      return {
        success: true,
        url: paymentRequest.url,
        authority: paymentRequest.authority,
        orderId: order.id,
      };
    } else {
      // Delete order if payment request failed
      await db.order.delete({
        where: { id: order.id },
      });

      return {
        success: false,
        message: 'خطا در ایجاد درخواست پرداخت',
      };
    }
  } catch (error) {
    console.error('Payment request error:', error);
    return {
      success: false,
      message: 'خطا در پردازش درخواست پرداخت',
    };
  }
}

/**
 * Verify payment from payment gateway
 */
export async function VerifyPayment(
  authority: string,
  orderId: string,
): Promise<PaymentVerificationResponse> {
  try {
    // Fetch order details
    const order = await db.order.findUnique({
      where: { id: orderId },
      include: {
        items: true,
        user: {
          select: {
            firstName: true,
            mobile: true,
          },
        },
      },
    });

    if (!order) {
      return {
        success: false,
        message: 'سفارش یافت نشد',
      };
    }

    // Initialize payment gateway for verification
    const ZarinpalCheckout = require('zarinpal-checkout');
    const zarinpal = ZarinpalCheckout.create(ZARINPAL_MERCHANT_ID, ZARINPAL_SANDBOX, 'IRT');

    const verification: TPaymentVerification = await zarinpal.PaymentVerification({
      Amount: Math.floor(order.grandTotal / 10), // Convert rial to toman
      Authority: authority,
    });

    // Payment already verified before
    if (verification?.status === 101) {
      return {
        success: true,
        message: 'این پرداخت قبلاً ثبت شده است!',
      };
    }

    // Payment successful
    if (verification && verification.status === 100 && verification.message === 'Paid') {
      // Update order status
      await db.order.update({
        where: { id: orderId },
        data: {
          orderStatus: 'PROCESSING',
          followUpCode: verification.refId.toString(),
          cardHash: verification.cardHash || '',
          cardPan: verification.cardPan || '',
          zarinpal_response_fee: verification.fee || 0,
        },
      });

      // Clear user's cart
      await db.cart.deleteMany({
        where: {
          userId: order.userId,
        },
      });

      // Send notifications
      await AdminOrderNotification({
        followUpCode: verification.refId.toString() || order.id.slice(-8),
        createdAt: order.createdAt,
        mobile: order.user?.mobile || 'نامشخص',
      });

      await BuyerOrderNotification({
        firstName: order.user?.firstName || 'کاربر',
        followUpCode: verification.refId.toString() || order.id.slice(-8),
        mobile: order.user?.mobile,
      });

      return {
        success: true,
        message: 'پرداخت با موفقیت انجام شد',
      };
    } else {
      // Payment failed
      await db.order.update({
        where: { id: orderId },
        data: {
          orderStatus: 'CANCELLED',
        },
      });

      return {
        success: false,
        message: 'پرداخت ناموفق بود',
        status: verification?.status,
      };
    }
  } catch (error) {
    console.error('Payment verification error:', error);
    return {
      success: false,
      message: 'خطا در تایید پرداخت',
    };
  }
}
