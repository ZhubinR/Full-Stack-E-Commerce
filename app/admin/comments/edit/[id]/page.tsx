export const dynamic = 'force-dynamic';

import { AdminGetCommentById } from '@/actions/admin/comments';
import AdminPageTitle from '@/components/admin/AdminPageTitle';
import { Card, CardContent } from '@/components/ui/card';
import AdminLayout from '@/layouts/AdminLayout';
import EditCommentForm from './_components/EditCommentForm';
import { Metadata } from 'next';

interface IParams {
  params: Promise<{ id: string }>;
}

export const metadata: Metadata = {
  title: 'ویرایش نظر کاربر |‌ دختری',
};

const AdminCommentsEditPage = async ({ params }: IParams) => {
  const { id } = await params;
  const comment = await AdminGetCommentById(id);

  return (
    <AdminLayout>
      <AdminPageTitle
        title="ویرایش نظر کاربر"
        description={`ویرایش نظر ${comment.data?.username}`}
      />

      <section>
        <Card>
          <CardContent className="pt-6">
            <EditCommentForm comment={comment?.data} />
          </CardContent>
        </Card>
      </section>
    </AdminLayout>
  );
};

export default AdminCommentsEditPage;
