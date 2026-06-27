export const dynamic = 'force-dynamic';

import AdminPageTitle from '@/components/admin/AdminPageTitle';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import AdminLayout from '@/layouts/AdminLayout';
import Link from 'next/link';
import { GetAllCategories } from '@/actions/categories';
import type { Metadata } from 'next';
import ShowCategoriesList from './_components/ShowCategoriesList';

export const metadata: Metadata = {
  title: 'مدیریت دسته‌بندی |‌ دختری',
};

const AdminCategoriesPage = async () => {
  const categories = await GetAllCategories();

  return (
    <AdminLayout>
      <AdminPageTitle title="مدیریت دسته‌بندی" description="مشاهده و مدیریت دسته‌بندی‌های سایت" />

      <section>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-5 sm:mb-6">
              <p className="font-bold mb-0">لیست دسته‌بندی‌ها</p>
              <Button asChild variant="default" size="sm">
                <Link href="/admin/categories/add">افزودن دسته‌بندی جدید</Link>
              </Button>
            </div>
            {categories?.data?.length ? (
              // <CategoriesTable categories={categories?.data} />
              <ShowCategoriesList categories={categories?.data || []} />
            ) : (
              <p>دسته بندی یافت نشد!</p>
            )}
          </CardContent>
        </Card>
      </section>
    </AdminLayout>
  );
};

export default AdminCategoriesPage;
