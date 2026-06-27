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
import { IMessage } from '@/interfaces/IMessage';
import { DateToJalali } from '@/utils/dateToJalali';
import { ColumnDef } from '@tanstack/react-table';
import { ArrowUpDown, MoreHorizontal } from 'lucide-react';
import Link from 'next/link';
import DeleteMessageBtn from './DeleteMessageBtn';

export const columns = (): ColumnDef<IMessage>[] => [
  {
    accessorKey: 'subject',
    header: 'موضوع',
    cell: ({ row }) => <p>{row.original.subject}</p>,
  },
  {
    accessorKey: 'name',
    header: 'نام',
    cell: ({ row }) => <p>{row.original.name}</p>,
  },
  {
    accessorKey: 'mobile',
    header: 'موبایل',
    cell: ({ row }) => <p>{row.original.mobile}</p>,
  },
  {
    accessorKey: 'message',
    header: 'پیام',
    cell: ({ row }) => (
      <div className="line-clamp-2 max-w-xs text-muted-foreground text-sm truncate">
        {row.original.message}
      </div>
    ),
  },
  {
    accessorKey: 'createdAt',
    header: ({ column }) => (
      <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}>
        تاریخ ارسال
        <ArrowUpDown className="h-4 w-4 ml-2" />
      </Button>
    ),
    cell: ({ row }) => {
      const persianDate = DateToJalali({ date: row.original.createdAt });
      return <p>{persianDate}</p>;
    },
  },
  {
    id: 'actions',
    cell: ({ row }) => {
      const { id, name } = row.original;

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
              <Link href={`/admin/messages/show-message/${id}`}>مشاهده جزئیات</Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={(e) => e.preventDefault()}>
              <DeleteMessageBtn userName={name} messageId={id} />
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];
