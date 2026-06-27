// components/home/HomeBlog.tsx   ← فایل اصلیت رو با این جایگزین کن
import { GetRelatedArticles } from '@/actions/articles';
import Image from 'next/image';
import Link from 'next/link';
import { Clock, ArrowLeft } from 'lucide-react';

const HomeBlog = async () => {
  const response = await GetRelatedArticles(8); // ۴ تا اصلی + ۴ تا کوچک
  const articles = response?.data || [];

  if (articles.length === 0) {
    return (
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-600 font-medium">مقاله‌ای یافت نشد!</p>
        </div>
      </section>
    );
  }

  const mainArticles = articles.slice(0, 4);
  const sideArticles = articles.slice(4, 8);

  return (
    <section className="py-12 lg:py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* عنوان + دکمه مشاهده بیشتر */}
        <div className="flex items-center justify-between mb-8 lg:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
            آخرین اخبار و مقالات <span className="text-pink-600">دختری</span>
          </h2>
          <Link
            href="/articles"
            className="hidden sm:flex items-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-2xl hover:bg-gray-800 transition-all group"
          >
            مشاهده بیشتر
            <ArrowLeft className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* ۴ کارت اصلی (موبایل: ۱ ستون، تبلت: ۲ ستون، دسکتاپ: ۲ ستون) */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {mainArticles.map((article) => (
              <Link
                key={article.id}
                href={`/articles/${article.slug}`}
                className="group flex flex-row-reverse items-start p-6 gap-5 bg-white rounded-3xl border border-gray-200 overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
              >
                {/* تصویر */}
                <div className="flex-shrink-0">
                  <div className="w-32 h-32 rounded-3xl overflow-hidden border-2 border-gray-100">
                    <Image
                      src={article.thumbnail || '/images/default-article.jpg'}
                      alt={article.title}
                      width={137}
                      height={132}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      priority={mainArticles.indexOf(article) < 2} // دو تا اول priority
                    />
                  </div>
                </div>

                {/* محتوا */}
                <div className="flex-1 text-right">
                  {/* عنوان */}
                  <h3 className="font-bold text-gray-900 text-base leading-relaxed line-clamp-2 mb-4">
                    {article.title}
                  </h3>
                  <div className="flex items-center justify-end gap-2 text-gray-500 text-sm">
                    <Clock className="w-4 h-4" />
                    <span>{new Date(article.updatedAt).toLocaleDateString('fa-IR')}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* ستون محبوب‌ترین‌ها (فقط دسکتاپ) */}
          {sideArticles.length > 0 && (
            <div className="hidden lg:block space-y-5">
              {/* <h3 className="text-xl font-bold text-gray-800 mb-4">محبوب‌ترین مقالات</h3> */}
              {sideArticles.map((article) => (
                <Link
                  key={article.id}
                  href={`/articles/${article.slug}`}
                  className="flex items-center gap-4 p-4 bg-white rounded-3xl border border-gray-200 hover:shadow-lg transition-all group"
                >
                  <div className="w-14 h-14 rounded-2xl bg-pink-100 overflow-hidden flex-shrink-0">
                    <Image
                      src={article.thumbnail || '/images/default-article.jpg'}
                      alt={article.title}
                      width={56}
                      height={56}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-sm font-medium text-gray-800 line-clamp-2 group-hover:text-pink-600 transition-colors">
                    {article.title}
                  </p>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* دکمه مشاهده بیشتر در موبایل */}
        <div className="sm:hidden text-center mt-10">
          <Link
            href="/articles"
            className="inline-flex items-center gap-2 bg-gray-900 text-white px-8 py-4 rounded-2xl text-lg font-medium hover:bg-gray-800 transition-all"
          >
            مشاهده همه مقالات
            <ArrowLeft className="w-6 h-6" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HomeBlog;
