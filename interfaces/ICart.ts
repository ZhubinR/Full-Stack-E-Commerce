// @/interfaces/ICart.ts

import type { IVariant } from '@/utils/VarientHelper';

/**
 * Cart item as stored in cart store (localStorage + state)
 */
export interface IUserCart {
  id: string;
  productId: string;
  productName: string;
  thumbnail: string;
  quantity: number;
  color?: string;
  price: number;
  oldPrice: number | null;
  variant?: IVariant | null; // نه undefined — فقط null یا شیء
  createdAt?: Date;
  updatedAt?: Date;
}

/**
 * Cart item as returned from database (GetUserCart)
 */
export interface ICartItemDisplay {
  id: string;
  productId: string;
  productName: string;
  thumbnail: string;
  quantity: number;
  price: number;
  oldPrice: number | null;
  variant?: IVariant | null;
  createdAt?: Date;
  updatedAt?: Date;
}

/**
 * Cart state interface for store
 */
export interface ICartStore {
  cartItems: IUserCart[];
  addToCart: (item: IUserCart) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  loadCartFromStorage: () => void;
  loadCartFromDatabase: () => Promise<void>;
  saveCartToStorage: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

/**
 * Cart summary for checkout/display
 */
export interface ICartSummary {
  totalItems: number;
  totalPrice: number;
  subtotal: number;
  shippingCost: number;
  discountAmount: number;
  finalTotal: number;
}

/**
 * Type guard to check if cart item has variant
 */
export function hasVariant(item: IUserCart | ICartItemDisplay): boolean {
  return !!item.variant && typeof item.variant === 'object';
}

/**
 * Type guard for ICartItemDisplay
 */
export function isCartItemDisplay(item: unknown): item is ICartItemDisplay {
  if (!item || typeof item !== 'object') return false;

  const i = item as Record<string, unknown>;

  return (
    typeof i.id === 'string' &&
    typeof i.productId === 'string' &&
    typeof i.productName === 'string' &&
    typeof i.thumbnail === 'string' &&
    typeof i.quantity === 'number' &&
    typeof i.price === 'number' &&
    (typeof i.oldPrice === 'number' || i.oldPrice === null) &&
    i.createdAt instanceof Date &&
    i.updatedAt instanceof Date
  );
}
