'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MenuIcon, User2 } from 'lucide-react';
import { useMediaQuery } from 'usehooks-ts';
import LogoImage from '@/public/images/logo.svg';
// import LogoTypeImage from '@/public/images/logo-type.svg';
import HeaderSearch from './HeaderSearch';
import { Button } from '../../ui/button';
import { GetAllPagesForSearch } from '@/actions/header';
import { useOverlayStore } from '@/store/overlay';
import { useHeaderStore } from '@/store/header';
import HeaderCartBtn from '../../cart/HeaderCartBtn';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../../ui/tooltip';
import HeaderSearchTriggerMobile from './HeaderSearchTriggerMobile';

type IData = {
  id: string;
  title: string;
  slug: string;
};

interface IProps {
  tokenFromCookie: string | undefined;
}

const TopHeader = ({ tokenFromCookie }: IProps) => {
  const { setShowOverlay } = useOverlayStore();
  const { setShowMobileMenu } = useHeaderStore();
  const isMobile = useMediaQuery('(max-width: 768px)');

  const [allPages, setAllPages] = useState<IData[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const cachedData = localStorage.getItem('allPages');
        const lastFetchTime = localStorage.getItem('lastFetchTime');
        const currentTime = Date.now();
        const oneHour = 60 * 60 * 1000;

        // If data exists and it's fresh, use it
        if (cachedData && lastFetchTime && currentTime - Number(lastFetchTime) < oneHour) {
          setAllPages(JSON.parse(cachedData));
          return;
        }

        // Otherwise, fetch new data
        const data = await GetAllPagesForSearch();

        localStorage.setItem('allPages', JSON.stringify(data));
        localStorage.setItem('lastFetchTime', currentTime.toString());

        setAllPages(data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  const onOpenMobileMenu = () => {
    setShowOverlay(true);
    setShowMobileMenu(true);
  };

  const linkCondition = tokenFromCookie || tokenFromCookie !== undefined ? '/my-account' : '/login';
  const tooltipCondition =
    tokenFromCookie || tokenFromCookie !== undefined ? 'ورود به پروفایل' : 'ورود / ثبت نام';

  return (
    <div className={`bg-white transition py-3 relative z-[2]`}>
      <div className="container">
        <div className="flex items-center flex-wrap md:flex-nowrap justify-between">
          <div className="md:w-1/12 lg:hidden order-1 flex items-center gap-4 md:gap-0">
            <Button onClick={onOpenMobileMenu} variant="outline" className="px-3">
              <MenuIcon />
            </Button>

            <Link href="/" className="inline-block md:hidden">
              <Image
                src={LogoImage}
                alt="دختری | فروشگاه آنلاین لوازم آرایشی و بهداشتی"
                title="دختری | فروشگاه آنلاین لوازم آرایشی و بهداشتی"
                width={48}
                height={48}
                className="inline-block h-9 md:h-11"
              />
            </Link>
          </div>

          <div className="hidden md:block md:w-auto order-2 shrink-0">
            <Link href="/">
              <Image
                src={LogoImage}
                alt="دختری | فروشگاه آنلاین لوازم آرایشی و بهداشتی"
                title="دختری | فروشگاه آنلاین لوازم آرایشی و بهداشتی"
                width={86}
                height={50}
                className="inline-block h-9 md:h-11"
              />
            </Link>
          </div>

          <div className="hidden md:block w-full md:w-auto grow order-4 md:order-2 md:ps-4 lg:ps-10 mt-4 md:mt-0">
            <HeaderSearch allPages={allPages || []} />
          </div>

          <div className="md:w-auto order-3 md:order-3 text-end">
            <div className="flex md:gap-2">
              <div className="md:hidden">
                <HeaderSearchTriggerMobile allPages={allPages || []} />
              </div>

              <TooltipProvider delayDuration={0}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="default" className="rounded-full bg-primary " asChild>
                      <Link href={linkCondition}>
                        {isMobile ? <User2 size={21} /> : <span>حساب کاربری</span>}
                      </Link>
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <span>{tooltipCondition}</span>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>

              <HeaderCartBtn />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopHeader;
