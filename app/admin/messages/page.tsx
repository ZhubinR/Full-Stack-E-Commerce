export const dynamic = 'force-dynamic';
import { AdminGetMessage } from '@/actions/admin/contact';
import AdminPageTitle from '@/components/admin/AdminPageTitle';
import { Card, CardContent } from '@/components/ui/card';
import AdminLayout from '@/layouts/AdminLayout';
import { Metadata } from 'next';
import ShowMessagesList from './_componenets/ShowMessagesList';

export const metadata: Metadata = {
  title: 'مدیریت نظرات کاربران |‌ دختری',
};

const AdminMessages = async () => {
  const messages = await AdminGetMessage();

  return (
    <AdminLayout>
      <AdminPageTitle
        title="پیام های کاربران در فرم تماس با ما"
        description="مدیریت و شماهده پیام های ارسالی کاربران در فرم تماس با ما"
      />

      <section>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-5 sm:mb-6">
              <p className="font-bold mb-0">لیست پیام ها</p>
            </div>
            <ShowMessagesList messages={messages?.data || []} />
          </CardContent>
        </Card>
      </section>
    </AdminLayout>
  );
};

export default AdminMessages;
