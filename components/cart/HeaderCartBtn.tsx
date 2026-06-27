'use client';

import { ShoppingCart } from 'lucide-react';
import { useMediaQuery } from 'usehooks-ts';
import { useEffect } from 'react';
import { toPersianNumbers } from '@/utils/toPersianNumbers';
import { useHeaderStore } from '@/store/header';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip';
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerTrigger } from '../ui/drawer';
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '../ui/dialog';
import { AlertDialogHeader } from '../ui/alert-dialog';
import CartList from './CartList';
import { useCartStore } from '@/store/cart';

const HeaderCartBtn = () => {
  const { showCartAside, setShowCartAside } = useHeaderStore();
  const { cartItems, loadCartFromStorage, getTotalItems } = useCartStore();
  const isDesktop = useMediaQuery('(min-width: 768px)');

  useEffect(() => {
    loadCartFromStorage();
  }, [loadCartFromStorage]);

  const onOpenCart = () => {
    setShowCartAside(!showCartAside);
  };

  const totalItems = getTotalItems();

  if (isDesktop) {
    return (
      <Dialog open={showCartAside} onOpenChange={onOpenCart}>
        <DialogTrigger asChild>
          <div className="relative group">
            <TooltipProvider delayDuration={0}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    className="md:w-10 md:h-9 font-medium aspect-square inline-flex items-center justify-center rounded-lg text-neutral-700 transition hover:bg-neutral-200"
                    onClick={onOpenCart}
                  >
                    <ShoppingCart size={21} />
                  </button>
                </TooltipTrigger>
                <TooltipContent>سبد خرید</TooltipContent>
              </Tooltip>
            </TooltipProvider>
            <span className="absolute -top-2 -end-2 aspect-square w-5 h-5 bg-red-600 text-white text-xs rounded-full flex items-center justify-center font-bold overflow-hidden text-center">
              {toPersianNumbers(totalItems)}
            </span>
          </div>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <AlertDialogHeader>
            <DialogTitle>سبد خرید شما</DialogTitle>
          </AlertDialogHeader>
          <CartList cartItems={cartItems} />
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Drawer open={showCartAside} onOpenChange={onOpenCart}>
      <DrawerTrigger asChild>
        <div className="relative group">
          <TooltipProvider delayDuration={0}>
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  className="w-10 h-9 font-medium aspect-square inline-flex items-center justify-center rounded-lg text-neutral-700 transition hover:bg-neutral-200"
                  onClick={onOpenCart}
                >
                  <ShoppingCart size={21} />
                </button>
              </TooltipTrigger>
              <TooltipContent>سبد خرید</TooltipContent>
            </Tooltip>
          </TooltipProvider>
          <span className="absolute -top-2 -end-2 aspect-square w-5 h-5 bg-red-600 text-white text-xs rounded-full flex items-center justify-center font-bold overflow-hidden text-center">
            {toPersianNumbers(totalItems)}
          </span>
        </div>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader className="text-start">
          <DrawerTitle>سبد خرید شما</DrawerTitle>
        </DrawerHeader>
        <div className="p-4 pt-0">
          <CartList cartItems={cartItems} />
        </div>
      </DrawerContent>
    </Drawer>
  );
};

export default HeaderCartBtn;
