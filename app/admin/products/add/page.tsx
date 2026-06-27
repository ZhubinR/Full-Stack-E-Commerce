export const dynamic = 'force-dynamic';

import AdminPageTitle from '@/components/admin/AdminPageTitle';
import { Card, CardContent } from '@/components/ui/card';
import AdminLayout from '@/layouts/AdminLayout';
import { Metadata } from 'next';
import AddProductForm from './_components/AddProductForm';
import { GetCategoriesWithSub } from '@/actions/categories';
import { GetAllBrands } from '@/actions/brands';

export const metadata: Metadata = {
  title: 'افزودن محصول جدید |‌ دختری',
};

const AdminProductsAddPage = async () => {
  const categories = await GetCategoriesWithSub();
  const brands = await GetAllBrands();

  return (
    <AdminLayout>
      <AdminPageTitle title="افزودن محصول جدید" />

      <section>
        <Card>
          <CardContent className="pt-6">
            <AddProductForm categories={categories?.data || []} brands={brands?.data || []} />
          </CardContent>
        </Card>
      </section>
    </AdminLayout>
  );
};

export default AdminProductsAddPage;
