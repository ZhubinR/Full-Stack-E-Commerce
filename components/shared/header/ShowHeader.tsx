'use client';

import { useEffect, useState } from 'react';
import HeaderMenu from './HeaderMenu';
import TopHeader from './TopHeader';
import Overlay from '../Overlay';
import MobileMenu from '../MobileMenu';

interface IMenu {
  id: string;
  title: string;
  slug: string;
}

interface ICategory extends IMenu {
  childCategories: ICategory[];
}

type IData = {
  categories: ICategory[];
  tokenFromCookie: string | undefined;
};

const ShowHeader = ({ categories, tokenFromCookie }: IData) => {
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (window.scrollY > 100) {
        if (currentScrollY > lastScrollY) {
          // Scrolling down
          setIsHeaderVisible(false);
        } else {
          // Scrolling up
          setIsHeaderVisible(true);
        }
      }

      // Update the last scroll position
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [lastScrollY]);

  return (
    <>
      <Overlay />
      <MobileMenu categories={categories} />
      <header
        className={`sticky top-0 start-0 w-full z-[3] border-b lg:border-none bg-white transition duration-200 ${isHeaderVisible ? 'translate-y-0' : '-translate-y-full'}`}
      >
        <TopHeader tokenFromCookie={tokenFromCookie} />
        <HeaderMenu categories={categories} />
      </header>
    </>
  );
};

export default ShowHeader;
