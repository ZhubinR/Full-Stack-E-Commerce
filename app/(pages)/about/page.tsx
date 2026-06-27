import { Check, Mail, MapPin, Phone } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import PageTitle, { IBreadCrumb } from '@/components/shared/PageTitle';
import MainLayout from '@/layouts/MainLayout';

export const metadata = {
  title: 'درباره ما | دختری',
  description:
    'مجموعه دختری با هدف ارائه بهترین تجهیزات پزشکی و خدمات مراقبت سلامت در منزل تاسیس شده است. ما متعهد به ارتقای کیفیت زندگی افراد از طریق نوآوری و خدمات مشتری عالی هستیم.',
  alternates: {
    canonical: `${process?.env?.NEXT_PUBLIC_URL}/about`,
  },
};

export default async function AboutPage() {
  const breadcrumbs: IBreadCrumb[] = [
    { id: 1, title: 'خانه', slug: '/' },
    { id: 2, title: 'درباره ما', slug: '/about' },
  ];

  return (
    <MainLayout>
      <PageTitle
        title="درباره ما"
        list={breadcrumbs}
        smallTitle
        subTitle="ما در تلاشیم تا با ارائه بهترین تجهیزات پزشکی، سلامت و رفاه را به خانه‌های شما بیاوریم."
      />

      <div className="container px-4">
        <section className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="relative h-[300px] md:h-[400px] rounded-2xl overflow-hidden">
            <Image
              src={'/images/about/about-image.jpg'}
              width={600}
              height={400}
              alt=""
              className="object-cover object-center h-full w-full "
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-4">داستان ما</h2>
            <p className="text-gray-600 mb-6">
              شرکت ما در سال ۱۳۸۵ با هدف ارائه بهترین تجهیزات پزشکی و خدمات مراقبت سلامت در منزل
              تاسیس شد. از آن زمان تاکنون، ما به طور مداوم در حال رشد و توسعه بوده‌ایم و اکنون به
              یکی از پیشروان صنعت تجهیزات پزشکی در ایران تبدیل شده‌ایم.
            </p>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <Check className="text-primary" />
                <span>بیش از ۱۵ سال تجربه در صنعت تجهیزات پزشکی</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="text-primary" />
                <span>همکاری با برترین برندهای جهانی</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="text-primary" />
                <span>خدمات پس از فروش ۲۴/۷</span>
              </li>
            </ul>
          </div>
        </section>

        <section className="bg-primary text-white rounded-2xl p-8 mb-16">
          <h2 className="text-3xl font-bold mb-4 text-center">ماموریت ما</h2>
          <p className="text-center max-w-3xl mx-auto">
            ماموریت ما ارتقای کیفیت زندگی افراد از طریق ارائه تجهیزات پزشکی با کیفیت و مقرون به صرفه
            است. ما متعهد هستیم که با نوآوری مداوم و خدمات مشتری عالی، استانداردهای جدیدی را در صنعت
            مراقبت‌های بهداشتی تعیین کنیم.
          </p>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center">تیم ما</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((member) => (
              <div key={member} className="bg-white rounded-xl shadow-md overflow-hidden">
                <div className="relative h-64">
                  <Image
                    src={'/images/about/placeholder.svg'}
                    width={600}
                    height={400}
                    alt=""
                    className="object-cover object-center h-full w-full "
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="font-bold text-xl mb-2">نام و نام خانوادگی</h3>
                  <p className="text-primary mb-4">سمت شغلی</p>
                  <p className="text-gray-600 mb-0">
                    توضیح مختصری درباره تجربیات و تخصص‌های این عضو تیم.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-gray-100 rounded-2xl p-8 text-center mb-10 sm:mb-12 lg:mb-14">
          <h2 className="text-3xl font-bold mb-4">با ما در تماس باشید</h2>
          <p className="text-gray-600 mb-6">
            برای کسب اطلاعات بیشتر درباره محصولات و خدمات ما، لطفاً با ما تماس بگیرید.
          </p>
          <div className="flex flex-col md:flex-row justify-center items-center gap-4">
            <div className="flex items-center gap-2">
              <Phone className="text-primary" />
              <span>09126659618</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="text-primary" />
              <span>info@dokhtari.com</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="text-primary" />
              <span>تهران‌، شهرک غرب</span>
            </div>
          </div>
          <Link
            href="/contact"
            className="inline-block mt-6 bg-primary text-white px-6 py-3 rounded-lg hover:bg-[#ff8c3d] transition-colors"
          >
            تماس با ما
          </Link>
        </section>
      </div>
    </MainLayout>
  );
}
