'use client';

import { ColumnDef } from '@tanstack/react-table';
import { ArrowUpDown, Check, MoreHorizontal, X } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { DateToJalali } from '@/utils/dateToJalali';
import { IArticleNonContent } from '@/interfaces/IArticle';
import DeleteBlogBtn from './DeleteBlogBtn';
import Link from 'next/link';

export const columns = () => {
  const columns: ColumnDef<IArticleNonContent>[] = [
    {
      accessorKey: 'thumbnail',
      header: 'عکس شاخص',
      cell: ({ row }) => {
        const article = row.original;
        return (
          <Image
            src={article.thumbnail || '/images/default-cover.jpg'}
            width={48}
            height={48}
            alt={article.title}
            className="inline-block w-12 h-12 rounded-full object-cover object-center"
          />
        );
      },
    },
    {
      accessorKey: 'title',
      header: 'عنوان',
    },
    {
      accessorKey: '_count.comments',
      header: 'کامنت ها',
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
        const article = row.original;
        return article.isPublished ? (
          <Check className="text-green-600 m-auto" size="20" />
        ) : (
          <X className="text-red-500 m-auto" size="20" />
        );
      },
    },
    {
      id: 'actions',
      cell: ({ row }) => {
        const article = row.original;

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
                <Link href={`/admin/articles/edit/${article.id}`}>ویرایش مقاله</Link>
              </DropdownMenuItem>
              <DropdownMenuItem dir="rtl">
                <a href={`/articles/${article.slug}`} target="_blank">
                  نمایش مقاله
                </a>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem dir="rtl" onClick={(e) => e.preventDefault()}>
                <DeleteBlogBtn blogId={article.id} pageTitle={article.title} />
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
