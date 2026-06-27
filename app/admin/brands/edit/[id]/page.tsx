import { AdminGetBrandById } from '@/actions/admin/brands';
import AdminPageTitle from '@/components/admin/AdminPageTitle';
import { Card, CardContent } from '@/components/ui/card';
import AdminLayout from '@/layouts/AdminLayout';
import React from 'react';
import EditBrandForm from './_components/EditBrandForm';

export default async function EditBrandPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const brandData = await AdminGetBrandById(id);

  return (
    <AdminLayout>
      <AdminPageTitle title="ویرایش برند" description="ویرایش  برند" />

      <section>
        <Card>
          <CardContent className="pt-6">
            {brandData.data ? (
              <EditBrandForm brandData={brandData.data} />
            ) : (
              <div>خطا در دریافت اطلاعات اسلایدر</div>
            )}
          </CardContent>
        </Card>
      </section>
    </AdminLayout>
  );
}
