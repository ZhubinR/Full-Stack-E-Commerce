'use client';

import { Pen } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useMediaQuery } from 'usehooks-ts';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle } from '@/components/ui/drawer';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { AlertDialogHeader } from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { IUserAddress } from '@/interfaces/IUser';
import EditAddressForm from './EditAddressForm';
import { IProvinceSchema } from '@/interfaces/IGeneral';

interface OrderItemProps {
  currentAddress: IUserAddress;
  provinces: IProvinceSchema[];
}

const EditAddressModal = ({ currentAddress, provinces }: OrderItemProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const isDesktop = useMediaQuery('(min-width: 768px)');

  const handleClick = () => {
    setIsOpen(!isOpen);
  };

  const address = useMemo(() => {
    if (!currentAddress) return null;
    return { ...currentAddress };
  }, [currentAddress]);

  if (isDesktop) {
    return (
      <>
        <TooltipProvider delayDuration={0}>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline" size="sm" onClick={handleClick}>
                <Pen className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>ویرایش آدرس</TooltipContent>
          </Tooltip>
        </TooltipProvider>

        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogContent className="sm:max-w-[425px] overflow-y-auto">
            <AlertDialogHeader>
              <DialogTitle>ویرایش آدرس</DialogTitle>
            </AlertDialogHeader>
            <EditAddressForm
              currentAddress={address as IUserAddress}
              provinces={provinces || []}
              isOpen={isOpen}
              onOpenChange={setIsOpen}
            />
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
              <Pen className="h-4 w-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>ویرایش آدرس</TooltipContent>
        </Tooltip>
      </TooltipProvider>

      <Drawer open={isOpen} onOpenChange={setIsOpen}>
        <DrawerContent className="overflow-y-auto">
          <DrawerHeader>
            <DrawerTitle>ویرایش سفارش</DrawerTitle>
          </DrawerHeader>
          <div className="px-4 pb-4">
            <EditAddressForm
              currentAddress={address as IUserAddress}
              provinces={provinces || []}
              isOpen={isOpen}
              onOpenChange={setIsOpen}
            />
          </div>
        </DrawerContent>
      </Drawer>
    </>
  );
};

export default EditAddressModal;
