'use client';

import BlogCard from '@/components/cards/BlogCard';
import { IRelatedArticle } from '@/interfaces/IArticle';
import 'swiper/css';
import { Swiper, SwiperSlide } from 'swiper/react';

interface IProps {
  articles: IRelatedArticle[];
}

export default function RelatedArticles({ articles }: IProps) {
  return (
    <section className="wrapper pt-0">
      <div className="container">
        <h2 className="text-2xl font-bold mb-6">مقالات مرتبط</h2>

        {/* Mobile: Swiper */}
        <div className="md:hidden">
          <Swiper spaceBetween={12} slidesPerView={1.3} dir="rtl" className="pb-4 pe-2">
            {articles.map((article) => (
              <SwiperSlide key={article.id} className="w-60">
                <BlogCard
                  title={article.title}
                  updatedAt={article.updatedAt}
                  thumbnail={article.thumbnail || '/images/default-cover.jpg'}
                  url={`/articles/${article.slug}`}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Desktop: Grid */}
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {articles.map((article) => (
            <BlogCard
              key={article.id}
              title={article.title}
              updatedAt={article.updatedAt}
              thumbnail={article.thumbnail || '/images/default-cover.jpg'}
              url={`/articles/${article.slug}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
