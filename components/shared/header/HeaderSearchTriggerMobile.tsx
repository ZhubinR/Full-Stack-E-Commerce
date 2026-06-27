'use client';

import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Search, X } from 'lucide-react';
import HeaderSearch from './HeaderSearch';
import { useState } from 'react';

interface IProps {
  allPages: {
    id: string;
    title: string;
    slug: string;
  }[];
}

const HeaderSearchTriggerMobile = ({ allPages }: IProps) => {
  const [showSearch, setShowSearch] = useState(false);

  return (
    <div>
      <TooltipProvider delayDuration={0}>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              className="aspect-square p-0"
              onClick={() => setShowSearch(!showSearch)}
            >
              {showSearch ? <X size={21} /> : <Search size={21} />}
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <span>جستجو در سایت</span>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>

      <div
        className={`absolute bottom-0 start-0 w-full bg-white translate-y-10 px-4 py-2 text-start
                ${showSearch ? 'block' : 'hidden'}`}
      >
        <HeaderSearch allPages={allPages || []} />
      </div>
    </div>
  );
};

export default HeaderSearchTriggerMobile;
