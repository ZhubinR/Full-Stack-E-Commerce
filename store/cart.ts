import { GetUserCart } from '@/actions/cart';
import type { IUserCart } from '@/interfaces/ICart';
import { create } from 'zustand';

interface ICartStore {
  cartItems: IUserCart[];
  addToCart: (item: IUserCart) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  loadCartFromStorage: () => void;
  loadCartFromDatabase: () => void;
  saveCartToStorage: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

const CART_STORAGE_KEY = 'userCart';

/**
 * Generate a unique identifier for a cart item that includes variant information
 * This ensures that the same product with different variants is treated as separate items
 */
function generateCartItemId(productId: string, variant?: object | null): string {
  if (!variant) {
    return productId;
  }

  try {
    // Create a sorted string representation of the variant for consistent comparison
    const variantString = JSON.stringify(variant, Object.keys(variant).sort());
    const hash = btoa(variantString).slice(0, 12); // Create a short hash
    return `${productId}-${hash}`;
  } catch (error) {
    console.error('Error generating cart item ID:', error);
    return productId;
  }
}

/**
 * Check if two variants are equal
 */
function areVariantsEqual(variant1?: object | null, variant2?: object | null): boolean {
  if (!variant1 && !variant2) return true;
  if (!variant1 || !variant2) return false;

  try {
    const str1 = JSON.stringify(variant1);
    const str2 = JSON.stringify(variant2);
    return str1 === str2;
  } catch {
    return false;
  }
}

export const useCartStore = create<ICartStore>((set, get) => ({
  cartItems: [],

  addToCart: (item: IUserCart) => {
    const { cartItems } = get();

    // Generate proper ID that includes variant information
    const itemId = generateCartItemId(item.productId, item.variant);

    // Check if item with same productId AND same variant already exists
    const existingItemIndex = cartItems.findIndex(
      (cartItem) =>
        cartItem.productId === item.productId && areVariantsEqual(cartItem.variant, item.variant),
    );

    let newCartItems: IUserCart[];

    if (existingItemIndex !== -1) {
      // Update quantity if exact item (product + variant) already exists
      newCartItems = cartItems.map((cartItem, index) =>
        index === existingItemIndex
          ? { ...cartItem, quantity: (cartItem.quantity || 1) + (item.quantity || 1) }
          : cartItem,
      );
    } else {
      // Add new item with proper ID that includes variant
      const itemWithProperID = {
        ...item,
        id: itemId, // Override the ID to include variant hash
      };
      newCartItems = [...cartItems, itemWithProperID];
    }

    set({ cartItems: newCartItems });
    get().saveCartToStorage();
  },

  removeFromCart: (id: string) => {
    const { cartItems } = get();
    const newCartItems = cartItems.filter((item) => item.id !== id);
    set({ cartItems: newCartItems });
    get().saveCartToStorage();
  },

  updateQuantity: (id: string, quantity: number) => {
    const { cartItems } = get();
    const newCartItems = cartItems.map((item) =>
      item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item,
    );
    set({ cartItems: newCartItems });
    get().saveCartToStorage();
  },

  clearCart: () => {
    set({ cartItems: [] });
    if (typeof window !== 'undefined') {
      localStorage.removeItem(CART_STORAGE_KEY);
    }
  },

  loadCartFromStorage: () => {
    if (typeof window !== 'undefined') {
      try {
        const storedCart = localStorage.getItem(CART_STORAGE_KEY);
        if (storedCart) {
          const cartItems = JSON.parse(storedCart);
          if (Array.isArray(cartItems)) {
            set({ cartItems });
          }
        }
      } catch (error) {
        console.error('Error loading cart from storage:', error);
      }
    }
  },

  loadCartFromDatabase: async () => {
    try {
      const result = await GetUserCart();
      if (result?.success && result?.data) {
        set({ cartItems: result.data as unknown as IUserCart[] });
      } else {
        // Try to load from localStorage if database is empty/null
        if (typeof window !== 'undefined') {
          const storedCart = localStorage.getItem(CART_STORAGE_KEY);
          if (storedCart) {
            const cartItems = JSON.parse(storedCart);
            if (Array.isArray(cartItems)) {
              set({ cartItems });
              return;
            }
          }
        }
        // If nothing in localStorage, set to empty array
        set({ cartItems: [] });
      }
    } catch (error) {
      console.error('Error loading cart from database:', error);
      // Fallback to localStorage on error
      if (typeof window !== 'undefined') {
        const storedCart = localStorage.getItem(CART_STORAGE_KEY);
        if (storedCart) {
          const cartItems = JSON.parse(storedCart);
          if (Array.isArray(cartItems)) {
            set({ cartItems });
            return;
          }
        }
      }
      set({ cartItems: [] });
    }
  },

  saveCartToStorage: () => {
    if (typeof window !== 'undefined') {
      const { cartItems } = get();
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    }
  },

  getTotalItems: () => {
    const { cartItems } = get();
    return cartItems.reduce((total, item) => total + (item.quantity || 1), 0);
  },

  getTotalPrice: () => {
    const { cartItems } = get();
    return cartItems.reduce((total, item) => total + (item.price || 0) * (item.quantity || 1), 0);
  },
}));
