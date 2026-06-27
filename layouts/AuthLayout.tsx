import { ReactNode } from 'react';
import Image from 'next/image';
import Logo from '@/public/images/logo.svg';
import Link from 'next/link';

interface IProps {
  children: ReactNode;
}

const AuthLayout = async ({ children }: IProps) => {
  // const token = await getCookieByKey("token");
  // const user = await GetCurrentUser({ accessToken: token! });

  return (
    <div className="flex flex-col min-h-[100svh] bg-zinc-900">
      <header className="pt-6 sm:pt-8 text-center">
        <Link href="/">
          <Image
            src={Logo}
            width={115}
            height={44}
            alt="دختری"
            className="table mx-auto rounded-lg"
          />
        </Link>
      </header>

      <main className="grow flex flex-col items-center justify-center">{children}</main>

      <footer className="py-6 text-center text-zinc-400" dir="ltr">
        Powered by{' '}
        <a href="https://navidbehroozi.ir" target="_blank" rel="noopener noreferrer">
          Topino 📲
        </a>
      </footer>
    </div>
  );
};

export default AuthLayout;
