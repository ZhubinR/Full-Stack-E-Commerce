import { JwtDecodedValue } from '@/lib/jwt';
// import AdminSidebar from '@/components/admin/AdminSidebar';
import { MessageSquareMore } from 'lucide-react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { ReactNode } from 'react';
import AdminSidebar from '@/components/admin/AdminSidebar';

interface IProps {
  children: ReactNode;
}

const AdminLayout = async ({ children }: IProps) => {
  const jwt = await JwtDecodedValue();
  if (!jwt || jwt?.role !== 'ADMIN') redirect('/auth');

  return (
    <div className="relative container-fluid bg-slate-200">
      <div className="w-full z-0 h-60 absolute start-0 top-0 bg-gradient-to-l from-rose-600 to-rose-800"></div>
      {/* <div className="w-full z-0 h-60 absolute start-0 top-0 bg-gradient-to-l from-cyan-800 to-teal-800"></div> */}

      <div className="flex flex-col min-h-screen sm:px-4 relative z-[1]">
        <header className="absolute end-4 top-6 flex justify-end w-fit">
          <div className="inline-flex">
            <Link
              href="/admin/comments"
              className="inline-flex items-center gap-2 text-white transition hover:text-primary"
            >
              <MessageSquareMore />
              نظرات کاربران
            </Link>
          </div>
        </header>

        <main className="grow pt-4">
          <div className="flex flex-wrap -mx-4">
            <div className="w-1/5 px-4">
              <AdminSidebar />
            </div>
            <div className="w-4/5 px-4 pt-20">{children}</div>
          </div>
        </main>

        <footer className="mb-4 mt-6 sm:mt-8">
          <div className="text-slate-600 text-start" dir="ltr">
            &copy; All rights reserved for dokhtari.com.
          </div>
        </footer>
      </div>
    </div>
  );
};

export default AdminLayout;
