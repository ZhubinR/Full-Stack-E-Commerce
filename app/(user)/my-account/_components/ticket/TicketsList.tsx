'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MessageCircle, Clock, CheckCircle, XCircle } from 'lucide-react';
import CreateTicketModal from './CreateTicketModal';
import { ITicket } from '@/interfaces/IUser';
import { DateToJalali } from '@/utils/dateToJalali';

const getStatusColor = (status: string) => {
  switch (status) {
    case 'open':
      return 'bg-red-100 text-red-800';
    case 'answered':
      return 'bg-blue-100 text-blue-800';
    case 'closed':
      return 'bg-green-100 text-green-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

const getPriorityColor = (priority: string) => {
  switch (priority.toLowerCase()) {
    case 'high':
      return 'bg-red-100 text-red-800';
    case 'normal':
      return 'bg-yellow-100 text-yellow-800';
    case 'low':
      return 'bg-green-100 text-green-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

const getStatusIcon = (status: string) => {
  switch (status.toLowerCase()) {
    case 'open':
      return <Clock className="w-4 h-4" />;
    case 'answered':
      return <MessageCircle className="w-4 h-4" />;
    case 'closed':
      return <CheckCircle className="w-4 h-4" />;
    default:
      return <XCircle className="w-4 h-4" />;
  }
};

export default function TicketsList({ tickets }: { tickets: ITicket[] }) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <MessageCircle className="w-5 h-5" />
            تیکت‌های پشتیبانی
          </CardTitle>
          <CreateTicketModal />
        </CardHeader>
        <CardContent>
          {tickets?.length > 0 ? (
            <div className="space-y-4">
              {tickets.map((ticket) => (
                <div
                  key={ticket.id}
                  className="border rounded-lg p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-medium text-lg mb-2">{ticket.subject}</h3>
                      <div className="flex items-center gap-2 mb-2">
                        <Badge className={getStatusColor(ticket.status)}>
                          <div className="flex items-center gap-1">
                            {getStatusIcon(ticket.status)}
                          </div>
                        </Badge>
                        <Badge className={getPriorityColor(ticket.priority)}>
                          اولویت {ticket.priority}
                        </Badge>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      مشاهده جزئیات
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                    <div>
                      <p>تاریخ ایجاد: {DateToJalali({ date: ticket.createdAt })}</p>
                    </div>
                    <div>
                      <p>آخرین پاسخ: {'ticket.lastReply'}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <MessageCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">هیچ تیکتی یافت نشد</h3>
              <p className="text-gray-600 mb-4">شما هنوز هیچ تیکت پشتیبانی ایجاد نکرده‌اید.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
