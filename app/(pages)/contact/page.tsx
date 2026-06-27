import PageTitle, { IBreadCrumb } from '@/components/shared/PageTitle';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import MainLayout from '@/layouts/MainLayout';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import ContactMessageForm from './_components/ContactMessageForm';

export const metadata = {
  title: 'تماس با ما | دختری',
  description:
    'اگر سؤالی دارید یا نیاز به کمک دارید، با ما تماس بگیرید. ما در مجموعه تامین کالا و تجهیزات پزشکی دختری همیشه آماده پاسخگویی به شما هستیم.',
  alternates: {
    canonical: `${process?.env?.NEXT_PUBLIC_URL}/contact`,
  },
};

const breadcrumbs: IBreadCrumb[] = [
  { id: 1, title: 'دختری', slug: '/' },
  { id: 2, title: 'تماس با ما', slug: '/contact' },
];

export default function ContactUs() {
  return (
    <MainLayout>
      <PageTitle
        title="تماس با ما"
        list={breadcrumbs}
        smallTitle
        subTitle="ما همیشه آماده پاسخگویی به سؤالات شما هستیم. لطفاً با ما در تماس باشید."
      />
      <section className="wrapper pt-4">
        <div className="container px-4 space-y-12" dir="rtl">
          <div className="grid md:grid-cols-2 gap-12">
            <ContactMessageForm />

            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl">اطلاعات تماس</CardTitle>
                <CardDescription>
                  از طریق راه‌های زیر می‌توانید با ما در ارتباط باشید.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center p-3 bg-muted rounded-lg">
                  <Phone className="text-primary ml-3 h-5 w-5" />
                  <span>09126659618</span>
                </div>
                <div className="flex items-center p-3 bg-muted rounded-lg">
                  <Mail className="text-primary ml-3 h-5 w-5" />
                  <span>info@dokhtari.com</span>
                </div>
                <div className="flex items-center p-3 bg-muted rounded-lg">
                  <MapPin className="text-primary ml-3 h-5 w-5" />
                  <span>تهران‌، شهرک غرب</span>
                </div>
                <div className="flex items-center p-3 bg-muted rounded-lg">
                  <Clock className="text-primary ml-3 h-5 w-5" />
                  <span>شنبه تا جمعه، ۹ صبح تا ۹ شب</span>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="shadow-lg overflow-hidden">
            <div className="h-72 bg-muted flex items-center justify-center">
              <span className="text-muted-foreground">نقشه اینجا قرار می‌گیرد</span>
            </div>
          </Card>

          <Card className="shadow-lg">
            <CardHeader className="items-center pb-10">
              <CardTitle className="text-2xl text-start">سؤالات متداول</CardTitle>
              <CardDescription className="text-start">
                پاسخ برخی از سؤالات رایج را اینجا بیابید
              </CardDescription>
            </CardHeader>
            <CardContent className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-bold mb-2">زمان ارسال سفارشات چقدر است؟</h3>
                <p className="text-muted-foreground">
                  معمولاً سفارشات در مدت <span className="text-primary">۲-۳</span> روز کاری ارسال
                  می‌شوند.
                </p>
              </div>
              <div>
                <h3 className="font-bold mb-2">آیا امکان مرجوع کردن کالا وجود دارد؟</h3>
                <p className="text-muted-foreground">
                  بله، تا <span className="text-primary">۷</span> روز پس از دریافت کالا امکان مرجوع
                  کردن وجود دارد.
                </p>
              </div>
              <div>
                <h3 className="font-bold mb-2">آیا محصولات گارانتی دارند؟</h3>
                <p className="text-muted-foreground">
                  بله، تمامی محصولات ما{' '}
                  <span className="text-primary">دارای گارانتی اصالت و سلامت کالا</span> هستند.
                </p>
              </div>
              <div>
                <h3 className="font-bold mb-2">روش‌های پرداخت چیست؟</h3>
                <p className="text-muted-foreground">
                  پرداخت آنلاین، کارت به کارت و <span className="text-primary">پرداخت در محل</span>{' '}
                  امکان‌ پذیر است.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </MainLayout>
  );
}
