export const dynamic = 'force-dynamic';
import AdminPageTitle from '@/components/admin/AdminPageTitle';
import { Card, CardContent } from '@/components/ui/card';
import AdminLayout from '@/layouts/AdminLayout';
import AddBrandForm from './_components/AddBrandForm';
// import { AdminGetProducts } from '@/actions/admin/products';

export default async function AddBrandPage() {
  // const products = await AdminGetProducts();

  // console.log(products);
  return (
    <AdminLayout>
      <AdminPageTitle title="افزودن برند جدید" description="مدیریت برند ها" />

      <section>
        <Card>
          <CardContent className="pt-6">
            <AddBrandForm />
          </CardContent>
        </Card>
      </section>
    </AdminLayout>
  );
}
