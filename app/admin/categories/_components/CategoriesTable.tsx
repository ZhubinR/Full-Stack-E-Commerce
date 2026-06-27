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
import { Check, PenBox, X } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { ICategoryNonContent } from '@/interfaces/ICategory';
import DeleteCategoryBtn from './DeleteCategoryBtn';

interface IProps {
  categories: ICategoryNonContent[];
}

const CategoriesTable: React.FC<IProps> = ({ categories }) => {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="text-start">عکس شاخص</TableHead>
          <TableHead className="text-center">عنوان</TableHead>
          <TableHead className="text-center">تاریخ آخرین ویرایش</TableHead>
          <TableHead className="text-center">تعداد کامنت ها</TableHead>
          <TableHead className="text-center">وضعیت انتشار</TableHead>
          <TableHead className="text-end">اقدامات</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {categories?.length ? (
          categories.map((category) => (
            <TableRow key={category.id}>
              <TableCell className="text-start text-xs sm:text-sm">
                <Image
                  src={category.thumbnail || '/images/default-cover.jpg'}
                  width={48}
                  height={48}
                  alt={category.title}
                  className="inline-block w-12 h-12 rounded-full object-cover object-center"
                />
              </TableCell>
              <TableCell className="text-center text-xs sm:text-sm">
                <a href={`/categories/${category.slug}`} target="_blank">
                  {category.title}
                </a>
              </TableCell>
              <TableCell className="text-center text-xs sm:text-sm">
                {DateToJalali({ date: category.updatedAt })}
              </TableCell>
              <TableCell className="text-center text-xs sm:text-sm">
                {category._count?.comments || 0}
              </TableCell>
              <TableCell className="text-center">
                {category.isPublished ? (
                  <Check className="text-green-600 m-auto" size="20" />
                ) : (
                  <X className="text-red-500 m-auto" size="20" />
                )}
              </TableCell>
              <TableCell className="text-end flex justify-end gap-4">
                <Button asChild variant="outline" size="icon">
                  <Link href={`/admin/categories/edit/${category.id}`}>
                    <PenBox />
                  </Link>
                </Button>
                <DeleteCategoryBtn categoryId={category.id} pageTitle={category.title} />
              </TableCell>
            </TableRow>
          ))
        ) : (
          <TableRow>
            <TableCell colSpan={6} className="text-center">
              دسته بندی یافت نشد!
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
};

export default CategoriesTable;
