'use client';

import { Eye } from 'lucide-react';
import { useMediaQuery } from 'usehooks-ts';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle } from '@/components/ui/drawer';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { AlertDialogHeader } from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { IUserOrders } from '@/interfaces/IUser';
import OrderDetails from './OrderDetails';

interface OrderItemProps {
  order: IUserOrders;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

const OrderItem = ({ order, isOpen, onOpenChange }: OrderItemProps) => {
  const isDesktop = useMediaQuery('(min-width: 768px)');

  const handleClick = () => {
    onOpenChange(!isOpen);
  };

  if (isDesktop) {
    return (
      <>
        <TooltipProvider delayDuration={0}>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline" size="sm" onClick={handleClick}>
                <Eye className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>نمایش جزئیات سفارش</TooltipContent>
          </Tooltip>
        </TooltipProvider>

        <Dialog open={isOpen} onOpenChange={onOpenChange}>
          <DialogContent className="sm:max-w-[425px]">
            <AlertDialogHeader>
              <DialogTitle>جزئیات سفارش شما</DialogTitle>
            </AlertDialogHeader>
            <OrderDetails order={order} />
          </DialogContent>
        </Dialog>
      </>
    );
  }

  return (
    <>
      <TooltipProvider delayDuration={0}>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="outline" size="sm" onClick={handleClick}>
              <Eye className="h-4 w-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>نمایش جزئیات سفارش</TooltipContent>
        </Tooltip>
      </TooltipProvider>

      <Drawer open={isOpen} onOpenChange={onOpenChange}>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>جزئیات سفارش</DrawerTitle>
          </DrawerHeader>
          <div className="px-4 pb-4">
            <OrderDetails order={order} />
          </div>
        </DrawerContent>
      </Drawer>
    </>
  );
};

export default OrderItem;
