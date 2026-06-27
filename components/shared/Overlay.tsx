'use client';

import { useHeaderStore } from '@/store/header';
import { useOverlayStore } from '@/store/overlay';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

const Overlay = () => {
  const { showOverlay, setShowOverlay } = useOverlayStore();
  const { setShowMobileMenu } = useHeaderStore();

  const onClickHandler = () => {
    setShowOverlay(false);
    setShowMobileMenu(false);
  };

  const pathname = usePathname();

  useEffect(() => {
    setShowOverlay(false);
    setShowMobileMenu(false);
  }, [pathname, setShowOverlay, setShowMobileMenu]);

  return (
    <div
      className={`fixed w-full h-full bg-black/60 z-[4] lg:z-[2] backdrop-blur-[2px] transition ${showOverlay ? 'visible opacity-100' : 'invisible opacity-0'}`}
      onClick={onClickHandler}
    />
  );
};

export default Overlay;
