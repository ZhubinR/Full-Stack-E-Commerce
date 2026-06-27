import AdminPageTitle from '@/components/admin/AdminPageTitle';
import { Card, CardContent } from '@/components/ui/card';
import AdminLayout from '@/layouts/AdminLayout';
import { AdminGetComments } from '@/actions/admin/comments';
import { Metadata } from 'next';
import ShowCommentsList from './_components/ShowCommentsList';

export const metadata: Metadata = {
  title: 'مدیریت نظرات کاربران |‌ دختری',
};

const AdminCommentsPage = async () => {
  const comments = await AdminGetComments();

  return (
    <AdminLayout>
      <AdminPageTitle title="نظرات کاربران" description="مدیریت و پاسخ‌دهی به نظرات کاربران" />

      <section>
        <Card>
          <CardContent className="pt-6">
            {/* <CommentsTable comments={comments?.data || []} /> */}
            <ShowCommentsList comments={comments?.data || []} />
          </CardContent>
        </Card>
      </section>
    </AdminLayout>
  );
};

export default AdminCommentsPage;
