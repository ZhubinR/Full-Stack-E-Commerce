import { AdminGetMessageById } from '@/actions/admin/contact';
import AdminPageTitle from '@/components/admin/AdminPageTitle';
import { Card, CardContent } from '@/components/ui/card';
import AdminLayout from '@/layouts/AdminLayout';
import React from 'react';
import DeleteMessageBtn from '../../_componenets/DeleteMessageBtn';

export default async function ShowMessagePage({ params }: { params: Promise<{ id: number }> }) {
  const { id } = await params;

  const message = await AdminGetMessageById(Number(id));

  return (
    <AdminLayout>
      <AdminPageTitle title="مشاهده پیام کاربر" description="مشاهده پیام کاربر" />
      <section>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-5 sm:mb-6">
              <p className="font-bold mb-0">محتوای پیام کاربر {message.data?.name}</p>
            </div>

            <div className="flex flex-col">
              <div className="border rounded-lg p-4">
                <div className="space-y-2">
                  <p className="font-semibold text-md">کاربر : {message.data?.name} </p>
                  <div className="flex justify-between">
                    <p className="font-semibold text-md">موضوع: {message.data?.subject}</p>
                    {message.data && (
                      <DeleteMessageBtn
                        messageId={message?.data?.id}
                        userName={message?.data?.name}
                      />
                    )}
                  </div>
                </div>

                <p className="mt-4">{message.data?.message}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
    </AdminLayout>
  );
}
