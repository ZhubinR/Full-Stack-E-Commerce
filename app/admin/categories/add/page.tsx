export const dynamic = 'force-dynamic';

import AdminPageTitle from '@/components/admin/AdminPageTitle';
import { Card, CardContent } from '@/components/ui/card';
import AdminLayout from '@/layouts/AdminLayout';
import { Metadata } from 'next';
import AddCategoryForm from './_components/AddCategoryForm';
import { GetCategoriesWithSub } from '@/actions/categories';

export const metadata: Metadata = {
  title: 'افزودن دسته‌بندی جدید |‌ دختری',
};

const AdminCategoriesAddPage = async () => {
  const categories = await GetCategoriesWithSub();

  return (
    <AdminLayout>
      <AdminPageTitle title="افزودن دسته‌بندی جدید" />

      <section>
        <Card>
          <CardContent className="pt-6">
            <AddCategoryForm categories={categories?.data || []} />
          </CardContent>
        </Card>
      </section>
    </AdminLayout>
  );
};

export default AdminCategoriesAddPage;
