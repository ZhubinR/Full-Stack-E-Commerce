import { ReactNode } from 'react';
import '@/public/css/landing.css';
import Header from '@/components/shared/header/Header';
import TomanIcon from '@/components/TomanIcon';
import Footer from '@/components/shared/Footer';

interface IProps {
  children: ReactNode;
}

const MainLayout = async ({ children }: IProps) => {
  return (
    <>
      <TomanIcon />
      <div className="flex flex-col min-h-[100svh]">
        <Header />
        <main className="grow relative">{children}</main>
        <Footer />
      </div>
    </>
  );
};

export default MainLayout;
