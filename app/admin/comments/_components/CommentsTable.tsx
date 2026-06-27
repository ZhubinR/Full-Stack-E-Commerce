'use client';

import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { DateToJalali } from '@/utils/dateToJalali';
import Link from 'next/link';
import { Check, PenBox, X } from 'lucide-react';
import { IComment } from '@/interfaces/IComments';
import ReturnPageByComment from '@/utils/ReturnPageByComment';

interface IProps {
  comments: IComment[];
}

const CommentsTable: React.FC<IProps> = ({ comments }) => {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="text-start">نام کاربر</TableHead>
          <TableHead className="text-center">شماره تماس</TableHead>
          <TableHead className="text-center">صفحه</TableHead>
          <TableHead className="text-center">تاریخ ایجاد</TableHead>
          <TableHead className="text-center">وضعیت تایید</TableHead>
          <TableHead className="text-center">پاسخ ادمین</TableHead>
          <TableHead className="text-end">اقدامات</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {comments?.length ? (
          comments.map((comment) => (
            <TableRow key={comment.id}>
              <TableCell className="text-start text-xs sm:text-sm">{comment.username}</TableCell>
              <TableCell className="text-center text-xs">{comment.phoneNumber}</TableCell>
              <TableCell className="text-center text-xs">
                <ReturnPageByComment comment={comment} />
              </TableCell>
              <TableCell className="text-center text-xs">
                {DateToJalali({ date: comment.updatedAt })}
              </TableCell>
              <TableCell className="text-center">
                {comment.isPublished ? (
                  <Check className="text-green-600 m-auto" size="20" />
                ) : (
                  <X className="text-red-500 m-auto" size="20" />
                )}
              </TableCell>
              <TableCell className="text-center text-xs sm:text-sm">
                {comment.adminAnswer === null || comment.adminAnswer === '' ? (
                  <span className="text-red-500">پاسخ نداده</span>
                ) : (
                  'پاسخ داده'
                )}
              </TableCell>
              <TableCell className="flex justify-end gap-4">
                <Button asChild variant="outline" size="icon">
                  <Link href={`/admin/comments/edit/${comment.id}`}>
                    <PenBox />
                  </Link>
                </Button>
              </TableCell>
            </TableRow>
          ))
        ) : (
          <TableRow>
            <TableCell colSpan={7} className="text-center">
              کامنتی یافت نشد!
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
};

export default CommentsTable;
