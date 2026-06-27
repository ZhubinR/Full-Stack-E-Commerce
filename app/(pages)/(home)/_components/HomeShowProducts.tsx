'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import ProductCard from '@/components/cards/ProductCard';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { IHomeProduct } from '@/interfaces/IProduct';

interface IProps {
  sectionTitle: string;
  moreBtnUrl: string;
  grayBg?: boolean;
  products: IHomeProduct[];
}

const HomeShowProducts = ({ sectionTitle, moreBtnUrl, grayBg = false, products }: IProps) => {
  return (
    <section className={`wrapper ${grayBg ? 'bg-[#fafafc]' : 'bg-white'}`}>
      <div className="container">
        <div className="flex items-center gap-4 lg:gap-8 justify-between mb-6 sm:mb-8">
          <h2 className="text-base sm:text-lg lg:text-xl text-black font-bold">{sectionTitle}</h2>
          <div className="flex-1 h-[1px] bg-[#e2e2e2]"></div>
          <Link
            href={moreBtnUrl}
            className="text-white bg-primary px-4 py-2 rounded-full font-bold inline-flex items-center gap-1"
          >
            نمایش همه
            <ArrowLeft size={16} />
          </Link>
        </div>
        {products?.length ? (
          <Swiper
            className="px-12"
            loop
            modules={[Navigation, Autoplay]}
            autoplay={{ delay: 5000 }}
            spaceBetween={24}
            speed={500}
            // pagination={{ clickable: true }}
            breakpoints={{
              0: {
                slidesPerView: 1.2,
                spaceBetween: 8,
              },
              620: {
                slidesPerView: 2.5,
              },
              768: {
                slidesPerView: 3,
              },
              991: {
                slidesPerView: 4,
              },
              1280: {
                slidesPerView: 5,
              },
            }}
            // className="handle-pagination-slider"
          >
            {products.map((product, index) => (
              <SwiperSlide key={index}>
                <ProductCard
                  title={product.title}
                  url={`/products/${product.slug}`}
                  category={product.category?.title || 'دسته بندی نشده'}
                  oldPrice={product.oldPrice || 0}
                  currentPrice={product.currentPrice}
                  thumbnail={product.thumbnail || '/images/default-cover.jpg'}
                  isAvailable={product.isAvailable}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        ) : (
          <>محصولی یافت نشد!</>
        )}
      </div>
    </section>
  );
};

export default HomeShowProducts;
