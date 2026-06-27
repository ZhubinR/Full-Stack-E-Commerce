// columns.tsx
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ISlider } from '@/interfaces/ISlider';
import { DateToJalali } from '@/utils/dateToJalali';
import { ColumnDef } from '@tanstack/react-table';
import { ArrowUpDown, MoreHorizontal } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import DeleteSliderBtn from './DeleteSliderBtn';

export const columns = (): ColumnDef<ISlider>[] => [
  {
    accessorKey: 'desktopUrl',
    header: 'پیش‌ نمایش دسکتاپ',
    cell: ({ row }) => {
      const { desktopUrl, alt } = row.original;
      return (
        <Image
          src={desktopUrl}
          width={80}
          height={48}
          alt={alt || 'slider'}
          className="rounded-md object-cover w-12 h-12"
        />
      );
    },
  },
  {
    accessorKey: 'mobileUrl',
    header: 'پیش‌ نمایش موبایل',
    cell: ({ row }) => {
      const { mobileUrl, alt } = row.original;
      return (
        <Image
          src={mobileUrl}
          width={48}
          height={48}
          alt={alt || 'slider'}
          className="rounded-md object-cover w-12 h-12"
        />
      );
    },
  },
  {
    accessorKey: 'alt',
    header: 'ALT',
  },
  {
    accessorKey: 'updatedAt',
    header: ({ column }) => (
      <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}>
        آخرین ویرایش
        <ArrowUpDown className="h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => {
      const { updatedAt } = row.original;
      return DateToJalali({ date: updatedAt });
    },
  },
  {
    id: 'actions',
    cell: ({ row }) => {
      const slider = row.original;

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">باز کردن منو</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            <DropdownMenuLabel>اقدامات</DropdownMenuLabel>
            <DropdownMenuItem asChild>
              <Link href={`/admin/slider/edit/${slider.id}`}>ویرایش اسلایدر</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <a
                href={`${process.env.NEXT_PUBLIC_URL}/${slider.url}`}
                target="_blank"
                rel="noreferrer"
              >
                مشاهده لینک
              </a>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={(e) => e.preventDefault()}>
              <DeleteSliderBtn SliderTitle={slider.alt} sliderId={slider.id} />
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];
