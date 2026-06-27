import { ReactNode } from 'react';
import '@/public/css/landing.css';
import Header from '@/components/shared/header/Header';
import TomanIcon from '@/components/TomanIcon';
import Footer from '@/components/shared/Footer';
import { JwtDecodedValue } from '@/lib/jwt';
import { redirect } from 'next/navigation';

interface IProps {
  children: ReactNode;
}

const BuyerLayout = async ({ children }: IProps) => {
  const jwt = await JwtDecodedValue();
  if (!jwt || jwt?.role !== 'USER') redirect('/login');

  return (
    <>
      <TomanIcon />
      <div className="flex flex-col min-h-[100svh]">
        <Header />
        <main className="grow bg-neutral-100">{children}</main>
        <Footer />
      </div>
    </>
  );
};

export default BuyerLayout;
