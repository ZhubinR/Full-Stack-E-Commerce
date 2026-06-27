'use client';

import { ColumnDef } from '@tanstack/react-table';
import { ArrowUpDown, Check, MoreHorizontal, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { DateToJalali } from '@/utils/dateToJalali';
import { IComment } from '@/interfaces/IComments';
import ReturnPageByComment from '@/utils/ReturnPageByComment';
import Link from 'next/link';

export const columns = () => {
  const columns: ColumnDef<IComment>[] = [
    {
      accessorKey: 'username',
      header: 'نام کاربر',
    },
    {
      accessorKey: 'phoneNumber',
      header: 'شماره تماس',
    },
    {
      id: 'page',
      header: 'صفحه',
      cell: ({ row }) => {
        const comment = row.original;
        return (
          <span className="text-xs">
            <ReturnPageByComment comment={comment} />
          </span>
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
            تاریخ ایجاد
            <ArrowUpDown className="h-4 w-4" />
          </Button>
        );
      },
      cell: ({ row }) => {
        const comment = row.original;
        return DateToJalali({ date: comment.updatedAt });
      },
    },
    {
      accessorKey: 'isPublished',
      header: ({ column }) => {
        return (
          <Button variant="ghost" onClick={() => column.toggleSorting()}>
            وضعیت تایید
            <ArrowUpDown className="h-4 w-4" />
          </Button>
        );
      },
      cell: ({ row }) => {
        const comment = row.original;
        return comment.isPublished ? (
          <Check className="text-green-600 m-auto" size="20" />
        ) : (
          <X className="text-red-500 m-auto" size="20" />
        );
      },
    },
    {
      id: 'answer',
      header: ({ column }) => {
        return (
          <Button variant="ghost" onClick={() => column.toggleSorting()}>
            پاسخ ادمین
            <ArrowUpDown className="h-4 w-4" />
          </Button>
        );
      },
      cell: ({ row }) => {
        const comment = row.original;
        return comment.adminAnswer === null || comment.adminAnswer === '' ? (
          <span className="text-red-500">پاسخ نداده</span>
        ) : (
          'پاسخ داده'
        );
      },
    },
    {
      id: 'actions',
      cell: ({ row }) => {
        const comment = row.original;

        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">باز کردن منو</span>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              {/* <DropdownMenuLabel dir="rtl">اقدامات</DropdownMenuLabel> */}
              <DropdownMenuItem dir="rtl">
                <Link href={`/admin/comments/edit/${comment.id}`}>ویرایش نظر</Link>
              </DropdownMenuItem>
              {/* <DropdownMenuItem
                                dir="rtl"
                                onClick={() => router.push(`/categories/${category.slug}`)}
                            >
                                نمایش دسته‌بندی
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem dir="rtl" onClick={(e) => e.preventDefault()}>
                                <DeleteCategoryBtn categoryId={category.id} pageTitle={category.title} />
                            </DropdownMenuItem> */}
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
