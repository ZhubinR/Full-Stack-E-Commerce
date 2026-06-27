export const dynamic = 'force-dynamic';

import { AdminGetArticleById } from '@/actions/admin/articles';
import AdminPageTitle from '@/components/admin/AdminPageTitle';
import { Card, CardContent } from '@/components/ui/card';
import AdminLayout from '@/layouts/AdminLayout';
import EditArticleForm from './_components/EditArticleForm';
import { Metadata } from 'next';

interface IPrams {
  params: Promise<{ id: string }>;
}

export const metadata: Metadata = {
  title: 'ویرایش مقاله |‌ دختری',
};

const AdminArticlesEditPage = async ({ params }: IPrams) => {
  const { id } = await params;
  const article = await AdminGetArticleById(id);

  return (
    <AdminLayout>
      <AdminPageTitle
        title={`ویرایش ${article?.data?.title}`}
        // description="مدیریت اخبار و مقالات"
      />

      <section>
        <Card>
          <CardContent className="pt-6">
            {article?.data && <EditArticleForm article={article.data} />}
          </CardContent>
        </Card>
      </section>
    </AdminLayout>
  );
};

export default AdminArticlesEditPage;
