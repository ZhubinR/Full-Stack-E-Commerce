import AdminPageTitle from '@/components/admin/AdminPageTitle';
import { Card, CardContent } from '@/components/ui/card';
import AdminLayout from '@/layouts/AdminLayout';
import AddSliderForm from './_components/AddSliderForm';

export default function AddSliderPage() {
  return (
    <AdminLayout>
      <AdminPageTitle title="افزودن اسلایدر جدید" description="مدیریت اسلایدر ها" />

      <section>
        <Card>
          <CardContent className="pt-6">
            <AddSliderForm />
          </CardContent>
        </Card>
      </section>
    </AdminLayout>
  );
}
