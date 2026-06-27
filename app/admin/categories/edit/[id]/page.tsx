export const dynamic = 'force-dynamic';

import { Card, CardContent } from '@/components/ui/card';
import AdminLayout from '@/layouts/AdminLayout';
import { Metadata } from 'next';
import EditCategoryForm from './_components/EditCategoryForm';
import AdminPageTitle from '@/components/admin/AdminPageTitle';
import { GetCategoriesWithSub, GetCategoryById } from '@/actions/categories';
import { IDefaultCategory } from '@/interfaces/ICategory';

export const metadata: Metadata = {
  title: 'ویرایش دسته بندی |‌ دختری',
};

interface IParams {
  params: Promise<{ id: string }>;
}

const AdminCategoriesEditPage = async ({ params }: IParams) => {
  const { id } = await params;
  const currentCategory = await GetCategoryById(id);
  const categories = await GetCategoriesWithSub();

  return (
    <AdminLayout>
      <AdminPageTitle title="ویرایش دسته بندی" />

      <section>
        <Card>
          <CardContent className="pt-6">
            <EditCategoryForm
              categories={categories?.data || []}
              categoryId={currentCategory?.data?.id || id}
              currentCategory={currentCategory?.data as IDefaultCategory}
            />
          </CardContent>
        </Card>
      </section>
    </AdminLayout>
  );
};

export default AdminCategoriesEditPage;
