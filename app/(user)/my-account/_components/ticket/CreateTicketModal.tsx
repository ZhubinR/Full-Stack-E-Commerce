'use client';

import { Plus } from 'lucide-react';
import { useMediaQuery } from 'usehooks-ts';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle } from '@/components/ui/drawer';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { AlertDialogHeader } from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import CreateTicketForm from './CreateTicketForm';

const CreateTicketModal = () => {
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
                <Plus className="w-4 h-4" />
                ثبت تیکت جدید
              </Button>
            </TooltipTrigger>
            <TooltipContent>یک تیکت جدید باز کنید</TooltipContent>
          </Tooltip>
        </TooltipProvider>

        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogContent className="sm:max-w-[425px]">
            <AlertDialogHeader>
              <DialogTitle>افزودن تیکت جدید</DialogTitle>
            </AlertDialogHeader>
            <CreateTicketForm isOpen={isOpen} onOpenChange={setIsOpen} />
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
              ثبت تیکت جدید
            </Button>
          </TooltipTrigger>
          <TooltipContent>یک تیکت جدید باز کنید</TooltipContent>
        </Tooltip>
      </TooltipProvider>

      <Drawer open={isOpen} onOpenChange={setIsOpen}>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>افزودن تیکت جدید</DrawerTitle>
          </DrawerHeader>
          <div className="px-4 pb-4">
            <CreateTicketForm isOpen={isOpen} onOpenChange={setIsOpen} />
          </div>
        </DrawerContent>
      </Drawer>
    </>
  );
};

export default CreateTicketModal;
