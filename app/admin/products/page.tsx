import AdminPageTitle from '@/components/admin/AdminPageTitle';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import AdminLayout from '@/layouts/AdminLayout';
import Link from 'next/link';
import { Metadata } from 'next';
import ShowProductsList from './_components/ShowProductsList';
import { AdminGetProducts } from '@/actions/admin/products';

export const metadata: Metadata = {
  title: 'مدیریت محصولات |‌ دختری',
};

const AdminProductsPage = async () => {
  const products = await AdminGetProducts();

  return (
    <AdminLayout>
      <AdminPageTitle
        title="مدیریت محصولات"
        description="مشاهده محصولات فروشگاه و تغییر موارد مرتبط به آن ها"
      />

      <section>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-5 sm:mb-6">
              <p className="font-bold mb-0">لیست محصولات</p>
              <Button asChild variant="default" size="sm">
                <Link href="/admin/products/add">افزودن محصول جدید</Link>
              </Button>
            </div>
            {products?.data?.length ? (
              // <ProductsTable products={products?.data} />
              <ShowProductsList products={products?.data || []} />
            ) : (
              <p>محصولی یافت نشد!</p>
            )}
          </CardContent>
        </Card>
      </section>
    </AdminLayout>
  );
};

export default AdminProductsPage;
