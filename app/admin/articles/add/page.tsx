export const dynamic = 'force-dynamic';

import AdminPageTitle from '@/components/admin/AdminPageTitle';
import { Card, CardContent } from '@/components/ui/card';
import AdminLayout from '@/layouts/AdminLayout';
import AddArticleForm from './_components/AddArticleForm';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'افزودن مقاله جدید |‌ دختری',
};

const AdminArticlesAddPage = () => {
  return (
    <AdminLayout>
      <AdminPageTitle
        title="افزودن مقاله جدید"
        // description="مدیریت اخبار و مقالات"
      />

      <section>
        <Card>
          <CardContent className="pt-6">
            <AddArticleForm />
          </CardContent>
        </Card>
      </section>
    </AdminLayout>
  );
};

export default AdminArticlesAddPage;
