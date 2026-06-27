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
import DeleteProductBtn from './DeleteProductBtn';
import { IProductNonContent } from '@/interfaces/IProduct';
// import DeleteBlogBtn from '../../articles/_components/DeleteBlogBtn';

interface IProps {
  products: IProductNonContent[];
}

const ProductsTable: React.FC<IProps> = ({ products }) => {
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
        {products?.length ? (
          products.map((product) => (
            <TableRow key={product.id}>
              <TableCell className="text-start text-xs sm:text-sm">
                <Image
                  src={(product.thumbnail as string) || '/images/default-cover.jpg'}
                  width={48}
                  height={48}
                  alt={product.title}
                  className="inline-block w-12 h-12 rounded-full object-cover object-center"
                />
              </TableCell>
              <TableCell className="text-center text-xs sm:text-sm">
                <a href={`/products/${product.slug}`} target="_blank">
                  {product.title}
                </a>
              </TableCell>
              <TableCell className="text-center text-xs sm:text-sm">
                {DateToJalali({ date: product.updatedAt })}
              </TableCell>
              <TableCell className="text-center text-xs sm:text-sm">
                {product._count?.comments || 0}
              </TableCell>
              <TableCell className="text-center">
                {product.isPublished ? (
                  <Check className="text-green-600 m-auto" size="20" />
                ) : (
                  <X className="text-red-500 m-auto" size="20" />
                )}
              </TableCell>
              <TableCell className="text-end flex justify-end gap-4">
                <Button asChild variant="outline" size="icon">
                  <Link href={`/admin/products/edit/${product.id}`}>
                    <PenBox />
                  </Link>
                </Button>
                <DeleteProductBtn productId={product.id} productTitle={product.title} />
              </TableCell>
            </TableRow>
          ))
        ) : (
          <TableRow>
            <TableCell colSpan={6} className="text-center">
              مقاله ای یافت نشد!
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
};

export default ProductsTable;
