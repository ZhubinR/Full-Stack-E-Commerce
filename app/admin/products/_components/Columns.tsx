'use client';

import { ColumnDef } from '@tanstack/react-table';
import { ArrowUpDown, Check, MoreHorizontal, X } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { IProductNonContent } from '@/interfaces/IProduct';
import { DateToJalali } from '@/utils/dateToJalali';
import DeleteProductBtn from './DeleteProductBtn';
import AvailabilitySwitch from './AvailabilitySwitch';
import DailySwitch from './DailySwitch';

export const columns = () => {
  const columns: ColumnDef<IProductNonContent>[] = [
    {
      accessorKey: 'thumbnail',
      header: 'عکس شاخص',
      cell: ({ row }) => {
        const product = row.original;
        return (
          <Image
            src={product.thumbnail || '/images/default-cover.jpg'}
            width={48}
            height={48}
            alt={product.title}
            className="inline-block w-12 h-12 rounded-full object-cover object-center"
          />
        );
      },
    },
    {
      accessorKey: 'title',
      header: 'عنوان',
      cell: ({ row }) => {
        const product = row.original;
        return (
          <a href={`/products/${decodeURI(product.slug)}`} target="_blank">
            {product.title}
          </a>
        );
      },
    },
    // {
    //   accessorKey: '_count.comments',
    //   header: 'کامنت ها',
    // },
    {
      accessorKey: 'category',
      header: 'دسته‌بندی',
      cell: ({ row }) => {
        const product = row.original;
        return (
          <Link
            href={`/categories/${product.category?.slug}`}
            className="text-blue-600 text-xs hover:underline"
          >
            {product.category?.title}
          </Link>
        );
      },
    },
    {
      accessorKey: 'updatedAt',
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          >
            آخرین ویرایش
            <ArrowUpDown className="h-4 w-4" />
          </Button>
        );
      },
      cell: ({ row }) => {
        const product = row.original;
        return DateToJalali({ date: product.updatedAt });
      },
    },
    {
      accessorKey: 'isPublished',
      header: ({ column }) => {
        return (
          <Button variant="ghost" onClick={() => column.toggleSorting()}>
            وضعیت انتشار
            <ArrowUpDown className="h-4 w-4" />
          </Button>
        );
      },
      cell: ({ row }) => {
        const product = row.original;
        return product.isPublished ? (
          <Check className="text-green-600 m-auto" size="20" />
        ) : (
          <X className="text-red-500 m-auto" size="20" />
        );
      },
    },
    {
      accessorKey: 'isAvailable',
      header: ({ column }) => {
        return (
          <Button variant="ghost" onClick={() => column.toggleSorting()}>
            موجودی
            <ArrowUpDown className="h-4 w-4" />
          </Button>
        );
      },
      cell: ({ row }) => {
        const product = row.original;
        return <AvailabilitySwitch product={product} />;
      },
    },
    {
      accessorKey: 'isDailyOffer',
      header: ({ column }) => {
        return (
          <Button variant="ghost" onClick={() => column.toggleSorting()}>
            تخفیف روز
            <ArrowUpDown className="h-4 w-4" />
          </Button>
        );
      },
      cell: ({ row }) => {
        const product = row.original;
        return <DailySwitch product={product} />;
      },
    },
    {
      id: 'actions',
      cell: ({ row }) => {
        const product = row.original;

        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">باز کردن منو</span>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuLabel dir="rtl">اقدامات</DropdownMenuLabel>
              <DropdownMenuItem dir="rtl">
                <Link href={`/admin/products/edit/${product.id}`}>ویرایش محصول</Link>
              </DropdownMenuItem>
              <DropdownMenuItem dir="rtl">
                <a href={`/products/${product.slug}`} target="_blank">
                  نمایش محصول
                </a>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem dir="rtl" onClick={(e) => e.preventDefault()}>
                <DeleteProductBtn productId={product.id} productTitle={product.title} />
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];

  return columns;
};

// export const columns: ColumnDef<IExpertType>[] = [
//   {
//     accessorKey: "firstName",
//     header: "نام",
//   },
//   {
//     accessorKey: "lastName",
//     header: "نام خانوادگی",
//   },
//   {
//     accessorKey: "nationalCode",
//     header: "کد ملی",
//   },
//   {
//     accessorKey: "mobile",
//     header: "موبایل",
//   },
//   {
//     accessorKey: "createdAt",
//     header: ({ column }) => {
//       return (
//         <Button
//           variant="ghost"
//           onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
//         >
//           تاریخ ثبت نام
//           <ArrowUpDown className="h-4 w-4" />
//         </Button>
//       );
//     },
//     cell: ({ row }) => {
//       const expert = row.original;
//       return <DateToJalali date={expert.createdAt} />;
//     },
//   },
//   {
//     accessorKey: "isActive",
//     header: ({ column }) => {
//       return (
//         <Button variant="ghost" onClick={() => column.toggleSorting()}>
//           وضعیت اکانت
//           <ArrowUpDown className="h-4 w-4" />
//         </Button>
//       );
//     },
//     cell: ({ row }) => {
//       const expert = row.original;
//       return expert.isActive ? (
//         <Badge variant="success">تایید شده</Badge>
//       ) : (
//         <Badge variant="destructive">تایید نشده</Badge>
//       );
//     },
//   },
//   {
//     id: "actions",
//     cell: ({ row }) => {
//       const expert = row.original;

//       return (
//         <DropdownMenu>
//           <DropdownMenuTrigger asChild>
//             <Button variant="ghost" className="h-8 w-8 p-0">
//               <span className="sr-only">باز کردن منو</span>
//               <MoreHorizontal className="h-4 w-4" />
//             </Button>
//           </DropdownMenuTrigger>
//           <DropdownMenuContent align="start">
//             {/* <DropdownMenuLabel>اقدامات</DropdownMenuLabel> */}
//             <DropdownMenuItem
//               dir="rtl"
//               onClick={() => console.log(`expertId => ${expert.expertId}`)}
//             >
//               نمایش جزئیات بیشتر
//             </DropdownMenuItem>
//             <DropdownMenuItem dir="rtl">ویرایش اطلاعات</DropdownMenuItem>
//             <DropdownMenuItem dir="rtl">
//               <ActiveExpertBtn
//                 accessToken=""
//                 userId={expert.expertId}
//                 username={expert.firstName + " " + expert.lastName}
//               />
//             </DropdownMenuItem>
//             <DropdownMenuSeparator />
//             <DropdownMenuItem dir="rtl" className="text-red-600">
//               حذف متخصص
//             </DropdownMenuItem>
//           </DropdownMenuContent>
//         </DropdownMenu>
//       );
//     },
//   },
// ];
