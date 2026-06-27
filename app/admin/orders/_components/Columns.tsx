'use client';

import { ColumnDef } from '@tanstack/react-table';
import { ArrowUpDown, MoreHorizontal } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  // DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { DateToJalali } from '@/utils/dateToJalali';
import { IAdminOrders } from '@/interfaces/IUser';
import { toPersianNumbers } from '@/utils/toPersianNumbers';
import { formatRialToToman } from '@/utils/formatRialToToman';
import GetStatusColor from './GetStatusColor';
import { ChangeOrderStatusBtn } from '@/components/admin/orders/ChangeOrderStatusBtn';
import DeleteOrderBtn from './DeleteOrderBtn';

export const columns = () => {
  const columns: ColumnDef<IAdminOrders>[] = [
    {
      accessorKey: 'followUpCode',
      header: 'کد سفارش',
      cell: ({ row }) => {
        const order = row.original;
        return <p>#{order?.followUpCode?.slice(-8) || order?.id?.slice(-8)}</p>;
      },
    },
    {
      accessorKey: 'user',
      header: 'نام خریدار',
      cell: ({ row }) => {
        const order = row.original;
        return (
          <p>
            <b className="block">{order.user?.firstName + ' ' + order.user?.lastName}</b>
            <small>({order.user?.mobile})</small>
          </p>
        );
      },
    },
    {
      accessorKey: 'grandTotal',
      header: 'جمع کل سفارش',
      cell: ({ row }) => {
        const order = row.original;
        return (
          <p>
            {toPersianNumbers(formatRialToToman(order.grandTotal))}
            <small className="ms-1">تومان</small>
          </p>
        );
      },
    },
    {
      accessorKey: 'createdAt',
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
        const order = row.original;
        return DateToJalali({ date: order.createdAt });
      },
    },
    {
      accessorKey: 'orderStatus',
      header: ({ column }) => {
        return (
          <Button variant="ghost" onClick={() => column.toggleSorting()}>
            وضعیت سفارش
            <ArrowUpDown className="h-4 w-4" />
          </Button>
        );
      },
      cell: ({ row }) => {
        const order = row.original;
        return <GetStatusColor orderStatus={order.orderStatus} />;
      },
    },
    {
      id: 'actions',
      cell: ({ row }) => {
        const order = row.original;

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
              <DropdownMenuItem dir="rtl" asChild>
                <Link href={`/admin/orders/${order.id}`} className="cursor-pointer">
                  نمایش تمام جزئیات
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem dir="rtl" onClick={(e) => e.preventDefault()}>
                <ChangeOrderStatusBtn
                  orderId={order.id}
                  username={order.user?.firstName + ' ' + order.user?.lastName}
                  isPureText
                />
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem dir="rtl" onClick={(e) => e.preventDefault()}>
                <DeleteOrderBtn orderId={order.id} followUpCode={order.followUpCode || order.id} />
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
