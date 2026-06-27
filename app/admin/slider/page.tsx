import { AdminGetSliders } from '@/actions/admin/slider';
import AdminPageTitle from '@/components/admin/AdminPageTitle';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import AdminLayout from '@/layouts/AdminLayout';
import { Metadata } from 'next';
import Link from 'next/link';
import ShowSlidersList from './_componenets/ShowSliderList';

export const metadata: Metadata = {
  title: 'مدیریت اسلایدشو |‌ دختری',
};

const AdminSliderPage = async () => {
  const sliders = await AdminGetSliders();

  return (
    <AdminLayout>
      <AdminPageTitle title="مدیریت اسلایدشو" description="تغییر عکس های اسلایدشو صفحه اصلی سایت" />

      <section>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-5 sm:mb-6">
              <p className="font-bold mb-0">لیست اسلایدر ها</p>
              <Button asChild variant="default" size="sm">
                <Link href="/admin/slider/add">افزودن اسلاید جدید</Link>
              </Button>
            </div>
            {sliders.data?.length ? <ShowSlidersList sliders={sliders?.data} /> : 'موردی یافت نشد!'}
          </CardContent>
        </Card>
      </section>
    </AdminLayout>
  );
};

export default AdminSliderPage;
