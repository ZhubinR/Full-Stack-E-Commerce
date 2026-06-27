import Link from 'next/link';
import { AdminGetArticles } from '@/actions/admin/articles';
import AdminPageTitle from '@/components/admin/AdminPageTitle';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import AdminLayout from '@/layouts/AdminLayout';
import { Metadata } from 'next';
import ShowArticlesList from './_components/ShowArticlesList';

export const metadata: Metadata = {
  title: 'مدیریت بلاگ |‌ دختری',
};

const AdminArticlesPage = async () => {
  const articles = await AdminGetArticles();

  return (
    <AdminLayout>
      <AdminPageTitle title="بلاگ" description="مدیریت اخبار و مقالات" />

      <section>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-5 sm:mb-6">
              <p className="font-bold mb-0">لیست مقالات</p>
              <Button asChild variant="default" size="sm">
                <Link href="/admin/articles/add">افزودن مقاله جدید</Link>
              </Button>
            </div>

            {/* <ArticlesTable articles={articles?.data || []} /> */}
            <ShowArticlesList articles={articles?.data || []} />
          </CardContent>
        </Card>
      </section>
    </AdminLayout>
  );
};

export default AdminArticlesPage;
