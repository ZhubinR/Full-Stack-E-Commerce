'use client';

import { Plus } from 'lucide-react';
import { useMediaQuery } from 'usehooks-ts';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle } from '@/components/ui/drawer';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { AlertDialogHeader } from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import AddAddressForm from './AddAddressForm';
import { IProvinceSchema } from '@/interfaces/IGeneral';
import { useState } from 'react';

interface OrderItemProps {
  provinces: IProvinceSchema[];
}

const AddAddressModal = ({ provinces }: OrderItemProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const isDesktop = useMediaQuery('(min-width: 768px)');

  const handleClick = () => {
    setIsOpen(!isOpen);
  };

  if (isDesktop) {
    return (
      <>
        <TooltipProvider delayDuration={0}>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="default" size="sm" onClick={handleClick}>
                <Plus className="h-4 w-4" />
                افزودن آدرس جدید
              </Button>
            </TooltipTrigger>
            <TooltipContent>یک آدرس جدید اضافه کنید</TooltipContent>
          </Tooltip>
        </TooltipProvider>

        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogContent className="sm:max-w-[425px]">
            <AlertDialogHeader>
              <DialogTitle>افزودن آدرس جدید</DialogTitle>
            </AlertDialogHeader>
            <AddAddressForm isOpen={isOpen} onOpenChange={setIsOpen} provinces={provinces || []} />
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
            <Button variant="default" size="sm" onClick={handleClick}>
              <Plus className="h-4 w-4" />
              افزودن آدرس جدید
            </Button>
          </TooltipTrigger>
          <TooltipContent>یک آدرس جدید اضافه کنید</TooltipContent>
        </Tooltip>
      </TooltipProvider>

      <Drawer open={isOpen} onOpenChange={setIsOpen}>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>افزودن آدرس جدید</DrawerTitle>
          </DrawerHeader>
          <div className="px-4 pb-4">
            <AddAddressForm isOpen={isOpen} onOpenChange={setIsOpen} provinces={provinces || []} />
          </div>
        </DrawerContent>
      </Drawer>
    </>
  );
};

export default AddAddressModal;
