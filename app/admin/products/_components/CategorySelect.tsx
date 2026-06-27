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
import { ICategoriesWithSubNonContent } from '@/interfaces/ICategory';

interface CategorySelectProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
  categories: ICategoriesWithSubNonContent[];
}

export function CategorySelect({ value, onChange, className, categories }: CategorySelectProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');

  const selectedCategory = categories?.find((cat) => cat.id === value);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className={cn('w-full justify-between', className)}
        >
          {selectedCategory ? selectedCategory.title : 'انتخاب دسته‌بندی...'}
          <ChevronsUpDown className="mr-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-full p-0" align="start">
        <Command>
          <CommandInput
            placeholder="جستجوی دسته‌بندی..."
            value={search}
            onValueChange={setSearch}
          />
          <CommandEmpty>دسته‌بندی یافت نشد</CommandEmpty>
          <CommandGroup className="max-h-[300px] overflow-y-auto">
            {categories?.map((category) => (
              <CommandItem
                key={category.id}
                value={category.id}
                onSelect={() => {
                  onChange(category.id);
                  setOpen(false);
                }}
              >
                <Check
                  className={cn(
                    'ml-2 h-4 w-4',
                    value === category.id ? 'opacity-100' : 'opacity-0',
                  )}
                />
                {category.title}
              </CommandItem>
            ))}
          </CommandGroup>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
