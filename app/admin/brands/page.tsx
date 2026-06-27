export const dynamic = 'force-dynamic';

import AdminPageTitle from '@/components/admin/AdminPageTitle';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import AdminLayout from '@/layouts/AdminLayout';
import Link from 'next/link';
import type { Metadata } from 'next';
import { GetAllBrands } from '@/actions/brands';
import ShowBrandsList from './_components/ShowBrandsList';

export const metadata: Metadata = {
  title: 'مدیریت برندها |‌ دختری',
};

const AdminBrandsPage = async () => {
  const brands = await GetAllBrands();

  return (
    <AdminLayout>
      <AdminPageTitle title="مدیریت برندها" description="مشاهده و مدیریت برندهای سایت" />

      <section>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-5 sm:mb-6">
              <p className="font-bold mb-0">لیست برندها</p>
              <Button asChild variant="default" size="sm">
                <Link href="/admin/brands/add">افزودن برند جدید</Link>
              </Button>
            </div>

            <ShowBrandsList brands={brands?.data || []} />
          </CardContent>
        </Card>
      </section>
    </AdminLayout>
  );
};

export default AdminBrandsPage;
