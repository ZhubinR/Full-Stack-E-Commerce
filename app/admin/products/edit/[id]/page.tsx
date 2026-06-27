export const dynamic = 'force-dynamic';

import AdminPageTitle from '@/components/admin/AdminPageTitle';
import { Card, CardContent } from '@/components/ui/card';
import AdminLayout from '@/layouts/AdminLayout';
import { Metadata } from 'next';
import EditProductForm from './_components/EditProductForm';
import { GetCategoriesWithSub } from '@/actions/categories';
import { GetAllBrands } from '@/actions/brands';
import { GetProductById } from '@/actions/products';

export const metadata: Metadata = {
  title: 'ویرایش محصول |‌ دختری',
};

interface IParams {
  params: Promise<{ id: string }>;
}

const AdminProductsEditPage = async ({ params }: IParams) => {
  const { id } = await params;
  const categories = await GetCategoriesWithSub();
  const brands = await GetAllBrands();
  const product = await GetProductById(id);

  return (
    <AdminLayout>
      <AdminPageTitle title={`ویرایش ${product?.data?.title}`} />

      <section>
        <Card>
          <CardContent className="pt-6">
            <EditProductForm
              categories={categories?.data || []}
              brands={brands?.data || []}
              product={product?.data}
            />
          </CardContent>
        </Card>
      </section>
    </AdminLayout>
  );
};

export default AdminProductsEditPage;
