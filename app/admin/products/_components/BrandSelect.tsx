'use client';

import { useState } from 'react';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
} from '@/components/ui/command';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { Check, ChevronsUpDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { IBrandNonContent } from '@/interfaces/IBrand';

interface BrandSelectProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
  brands: IBrandNonContent[];
}

export function BrandSelect({ value, onChange, className, brands }: BrandSelectProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');

  const selectedBrand = brands?.find((brand) => brand.id === value);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className={cn('w-full justify-between', className)}
        >
          {selectedBrand ? selectedBrand.title : 'انتخاب برند...'}
          <ChevronsUpDown className="mr-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-full p-0" align="start">
        <Command>
          <CommandInput placeholder="جستجوی برند..." value={search} onValueChange={setSearch} />
          <CommandEmpty>برندی یافت نشد</CommandEmpty>
          <CommandGroup className="min-w-[240px] max-h-[300px] overflow-y-auto">
            {brands?.map((brand) => (
              <CommandItem
                key={brand.id}
                value={brand.id}
                onSelect={() => {
                  onChange(brand.id);
                  setOpen(false);
                }}
              >
                <Check
                  className={cn('ml-2 h-4 w-4', value === brand.id ? 'opacity-100' : 'opacity-0')}
                />
                {brand.title}
              </CommandItem>
            ))}
          </CommandGroup>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
