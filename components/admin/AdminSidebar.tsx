'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import {
  ClipboardListIcon,
  Grid2X2,
  ImageIcon,
  LayoutDashboard,
  Logs,
  LucideListOrdered,
  MailCheck,
  Rss,
  Users2,
} from 'lucide-react';
import { Button } from '../ui/button';
import { deleteCookieByKey } from '@/actions/cookie';
import AvatarImage from '@/public/images/user-avatar.svg';
import { toast } from '@/hooks/use-toast';
import { useEffect } from 'react';
import { useAdminStore } from '@/store/admin';
import { toPersianNumbers } from '@/utils/toPersianNumbers';

const AdminSidebar = () => {
  const router = useRouter();
  const pathname = usePathname();
  const { sidebarOrdersCount, fetchOrdersCount } = useAdminStore();

  const onLoggout = () => {
    deleteCookieByKey('token');
    toast({ variant: 'success', title: 'با موفقیت خارج شدید!' });
    router.push('/');
  };

  useEffect(() => {
    fetchOrdersCount();
  }, [fetchOrdersCount]);

  return (
    <aside className="flex flex-col h-full">
      <a
        href="/"
        target="_blank"
        className="block text-center mb-6 w-full rounded-xl bg-white font-bold text-lg sm:text-xl lg:text-2xl py-3 px-4"
      >
        <span className="text-primary">Dokhtari</span>
      </a>

      <div className="grow overflow-auto bg-white rounded-xl shadow-md">
        <div className="text-center mx-4 py-4 mb-4 border-b border-slate-300">
          <Image
            src={AvatarImage}
            width={72}
            height={72}
            alt="ادمین"
            className="inline-block rounded-full mb-2"
          />
          <p className="font-medium text-sm">ادمین</p>
        </div>

        <ul>
          <li>
            <Link
              className={`${pathname === '/admin' ? 'text-primary bg-primary/15' : 'text-slate-800'} font-medium text-sm flex items-center gap-2 transition hover:bg-primary/15 hover:text-primary py-3 px-4`}
              href="/admin"
            >
              <LayoutDashboard size={18} />
              داشبورد
            </Link>
          </li>
          <li>
            <Link
              className={`${pathname.includes('/admin/orders') ? 'text-primary bg-primary/15' : 'text-slate-800'} font-medium text-sm flex items-center gap-2 transition hover:bg-primary/15 hover:text-primary py-3 px-4`}
              href="/admin/orders"
            >
              <LucideListOrdered size={18} />
              مدیریت سفارشات
              <span className="size-4 text-xs bg-rose-600 text-white rounded-full inline-flex items-center justify-center -mt-3 -ms-1">
                {toPersianNumbers(sidebarOrdersCount)}
              </span>
            </Link>
          </li>
          <li>
            <Link
              className={`${pathname.includes('/admin/products') ? 'text-primary bg-primary/15' : 'text-slate-800'} font-medium text-sm flex items-center gap-2 transition hover:bg-primary/15 hover:text-primary py-3 px-4`}
              href="/admin/products"
            >
              <Logs size={18} />
              مدیریت محصولات
            </Link>
          </li>
          <li>
            <Link
              className={`${pathname.includes('/admin/categories') ? 'text-primary bg-primary/15' : 'text-slate-800'} font-medium text-sm flex items-center gap-2 transition hover:bg-primary/15 hover:text-primary py-3 px-4`}
              href="/admin/categories"
            >
              <ClipboardListIcon size={18} />
              مدیریت دسته‌بندی‌ها
            </Link>
          </li>
          <li>
            <Link
              className={`${pathname.includes('/admin/brands') ? 'text-primary bg-primary/15' : 'text-slate-800'} font-medium text-sm flex items-center gap-2 transition hover:bg-primary/15 hover:text-primary py-3 px-4`}
              href="/admin/brands"
            >
              <Grid2X2 size={18} />
              مدیریت برندها
            </Link>
          </li>
          <li>
            <Link
              className={`${pathname.includes('/admin/articles') ? 'text-primary bg-primary/15' : 'text-slate-800'} font-medium text-sm flex items-center gap-2 transition hover:bg-primary/15 hover:text-primary py-3 px-4`}
              href="/admin/articles"
            >
              <Rss size={18} />
              مدیریت بلاگ
            </Link>
          </li>
          <li>
            <Link
              className={`${pathname.includes('/admin/comments') ? 'text-primary bg-primary/15' : 'text-slate-800'} font-medium text-sm flex items-center gap-2 transition hover:bg-primary/15 hover:text-primary py-3 px-4`}
              href="/admin/comments"
            >
              <Users2 size={18} />
              نظرات کاربران
            </Link>
          </li>
          <li>
            <Link
              className={`${pathname.includes('/admin/slider') ? 'text-primary bg-primary/15' : 'text-slate-800'} font-medium text-sm flex items-center gap-2 transition hover:bg-primary/15 hover:text-primary py-3 px-4`}
              href="/admin/slider"
            >
              <ImageIcon size={18} />
              مدیریت اسلایدر
            </Link>
          </li>
          <li>
            <Link
              className={`${pathname.includes('/admin/messages') ? 'text-primary bg-primary/15' : 'text-slate-800'} font-medium text-sm flex items-center gap-2 transition hover:bg-primary/15 hover:text-primary py-3 px-4`}
              href="/admin/messages"
            >
              <MailCheck size={18} />
              مدیریت پیام ها
            </Link>
          </li>
        </ul>

        <div className="shrink-0 mt-4 pt-4 mb-4 mx-4 border-t border-slate-300">
          <Button
            variant="ghost"
            className="bg-transparent w-full text-red-600 bg-red-100 hover:bg-red-300"
            onClick={onLoggout}
          >
            خروج از حساب
          </Button>
        </div>
      </div>
    </aside>
  );
};

export default AdminSidebar;
