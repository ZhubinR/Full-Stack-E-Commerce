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
import type { ICitySchema } from '@/interfaces/IGeneral';

interface IProps {
  cities: ICitySchema[];
  onCityChange?: (city: ICitySchema | null) => void;
  selectedCity: ICitySchema | null;
  disabled?: boolean;
  disabledMessage?: string;
}

export function CitySelect({
  cities,
  onCityChange,
  selectedCity: externalSelectedCity, // Renamed to avoid confusion
  disabled = false,
  disabledMessage = 'ابتدا استان را انتخاب کنید',
}: IProps) {
  const [open, setOpen] = React.useState(false);
  const isDesktop = useMediaQuery('(min-width: 768px)');

  const [internalSelectedCity, setInternalSelectedCity] = React.useState<ICitySchema | null>(
    externalSelectedCity || null,
  );

  React.useEffect(() => {
    if (externalSelectedCity !== undefined) {
      setInternalSelectedCity(externalSelectedCity);
    }
  }, [externalSelectedCity]);

  const handleCitySelect = (city: ICitySchema | null) => {
    setInternalSelectedCity(city); // Update our own state for immediate UI feedback.
    onCityChange?.(city); // Notify the parent component.
  };

  const handleOpenChange = (newOpen: boolean) => {
    if (disabled && newOpen) {
      return;
    }
    setOpen(newOpen);
  };

  // A variable to determine what to display. It prioritizes the internal state.
  const cityToDisplay = internalSelectedCity;

  if (isDesktop) {
    return (
      <Popover open={open} onOpenChange={handleOpenChange}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className="w-full justify-start bg-transparent"
            disabled={disabled}
            title={disabled ? disabledMessage : undefined}
          >
            {disabled ? (
              <span className="text-gray-500">{disabledMessage}</span>
            ) : cityToDisplay ? ( // ✅ FIX: Use the state variable for display.
              <>{cityToDisplay.label}</>
            ) : (
              <>انتخاب کنید</>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[200px] p-0" align="start">
          <StatusList setOpen={setOpen} setSelectedCity={handleCitySelect} cities={cities || []} />
        </PopoverContent>
      </Popover>
    );
  }

  return (
    <Drawer open={open} onOpenChange={handleOpenChange}>
      <DrawerTrigger asChild>
        <Button
          variant="outline"
          className="w-full justify-start bg-transparent"
          disabled={disabled}
          title={disabled ? disabledMessage : undefined}
        >
          {disabled ? (
            <span className="text-gray-500">{disabledMessage}</span>
          ) : cityToDisplay ? ( // ✅ FIX: Use the state variable for display.
            <>{cityToDisplay.label}</>
          ) : (
            <>انتخاب کنید</>
          )}
        </Button>
      </DrawerTrigger>
      <DrawerContent>
        <div className="mt-4 border-t">
          <StatusList setOpen={setOpen} setSelectedCity={handleCitySelect} cities={cities || []} />
        </div>
      </DrawerContent>
    </Drawer>
  );
}

function StatusList({
  setOpen,
  setSelectedCity,
  cities,
}: {
  setOpen: (open: boolean) => void;
  setSelectedCity: (city: ICitySchema | null) => void;
  cities: ICitySchema[];
}) {
  return (
    <Command
      filter={(value, search) => {
        const cityItem = cities.find((city) => city.value === value);
        if (cityItem) {
          return cityItem.label.toLocaleLowerCase().includes(search.toLocaleLowerCase()) ? 1 : 0;
        }
        return 0;
      }}
    >
      <CommandInput placeholder="جستجوی شهر..." />
      <CommandList>
        <CommandEmpty>نتیجه ای یافت نشد.</CommandEmpty>
        <CommandGroup>
          {cities.map((city) => (
            <CommandItem
              key={city.value}
              value={city.value}
              onSelect={(value) => {
                setSelectedCity(cities.find((item) => item.value === value) || null);
                setOpen(false);
              }}
            >
              {city.label}
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </Command>
  );
}
