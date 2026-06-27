'use client';

import * as React from 'react';

import { useMediaQuery } from 'usehooks-ts';
import { Button } from '@/components/ui/button';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import { Drawer, DrawerContent, DrawerTrigger } from '@/components/ui/drawer';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import type { IProvinceSchema } from '@/interfaces/IGeneral';

interface IProps {
  provinces: IProvinceSchema[];
  onProvinceChange?: (province: IProvinceSchema | null) => void;
  selectedProvince?: IProvinceSchema | null;
}

export function ProvinceSelect({
  provinces,
  onProvinceChange,
  selectedProvince: externalSelectedProvince,
}: IProps) {
  const [open, setOpen] = React.useState(false);
  const isDesktop = useMediaQuery('(min-width: 768px)');
  const [selectedProvince, setSelectedProvince] = React.useState<IProvinceSchema | null>(
    externalSelectedProvince || null,
  );

  React.useEffect(() => {
    if (externalSelectedProvince !== undefined) {
      setSelectedProvince(externalSelectedProvince);
    }
  }, [externalSelectedProvince]);

  const handleProvinceSelect = (province: IProvinceSchema | null) => {
    setSelectedProvince(province);
    onProvinceChange?.(province);
  };

  if (isDesktop) {
    return (
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button variant="outline" className="w-full justify-start bg-transparent">
            {selectedProvince ? <>{selectedProvince.label}</> : <>انتخاب کنید</>}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[200px] p-0" align="start">
          <StatusList
            setOpen={setOpen}
            setSelectedProvince={handleProvinceSelect}
            provinces={provinces || []}
          />
        </PopoverContent>
      </Popover>
    );
  }

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger asChild>
        <Button variant="outline" className="w-full justify-start bg-transparent">
          {selectedProvince ? <>{selectedProvince.label}</> : <>انتخاب کنید</>}
        </Button>
      </DrawerTrigger>
      <DrawerContent>
        <div className="mt-4 border-t">
          <StatusList
            setOpen={setOpen}
            setSelectedProvince={handleProvinceSelect}
            provinces={provinces || []}
          />
        </div>
      </DrawerContent>
    </Drawer>
  );
}

function StatusList({
  setOpen,
  setSelectedProvince,
  provinces,
}: {
  setOpen: (open: boolean) => void;
  setSelectedProvince: (province: IProvinceSchema | null) => void;
  provinces: IProvinceSchema[];
}) {
  return (
    <Command>
      <CommandInput placeholder="جستجوی استان..." />
      <CommandList>
        <CommandEmpty>نتیجه ای یافت نشد.</CommandEmpty>
        <CommandGroup>
          {provinces.map((province) => (
            <CommandItem
              key={province.value}
              value={province.value}
              onSelect={(value) => {
                setSelectedProvince(provinces.find((priority) => priority.value === value) || null);
                setOpen(false);
              }}
            >
              {province.label}
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </Command>
  );
}
