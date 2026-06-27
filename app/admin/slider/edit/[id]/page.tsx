import AdminPageTitle from '@/components/admin/AdminPageTitle';
import { Card, CardContent } from '@/components/ui/card';
import AdminLayout from '@/layouts/AdminLayout';
import EditSliderForm from './_components/EditSliderForm';
import { AdminGetSliderById } from '@/actions/admin/slider';

interface IProps {
  params: Promise<{ id: string }>;
}

export default async function EditSliderPage({ params }: IProps) {
  const { id } = await params;

  const sliderData = await AdminGetSliderById(id);

  return (
    <AdminLayout>
      <AdminPageTitle title="ویرایش اسلایدر" description="ویرایش اسلایدر" />

      <section>
        <Card>
          <CardContent className="pt-6">
            {sliderData.data ? (
              <EditSliderForm sliderData={sliderData.data} />
            ) : (
              <div>خطا در دریافت اطلاعات اسلایدر</div>
            )}
          </CardContent>
        </Card>
      </section>
    </AdminLayout>
  );
}
