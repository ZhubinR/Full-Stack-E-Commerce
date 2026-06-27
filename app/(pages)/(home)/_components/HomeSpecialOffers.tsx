'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import Countdown from 'react-countdown';
import ProductCard from '@/components/cards/ProductCard';
import { IProductNonContent } from '@/interfaces/IProduct';

interface IProps {
  products: IProductNonContent[];
}

const HomeSpecialOffers = ({ products }: IProps) => {
  const renderCountdown = ({
    days,
    hours,
    minutes,
    seconds,
    completed,
  }: {
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
    completed: boolean;
  }) => {
    if (completed) {
      return <span>فرصت تخفیف تمام شد...</span>;
    } else {
      return (
        <ul className="flex items-center justify-center gap-2" dir="ltr">
          <li className="rounded-md size-7 sm:size-11 bg-white text-black inline-flex items-center justify-center flex-col">
            <span className="font-bold">{days}</span>
            <span className="hidden sm:block text-xs">روز</span>
          </li>
          <li className="text-white font-bold text-base">:</li>
          <li className="rounded-md size-7 sm:size-11 bg-white text-black inline-flex items-center justify-center flex-col">
            <span className="font-bold">{hours}</span>
            <span className="hidden sm:block text-xs">ساعت</span>
          </li>
          <li className="text-white font-bold text-base">:</li>
          <li className="rounded-md size-7 sm:size-11 bg-white text-black inline-flex items-center justify-center flex-col">
            <span className="font-bold">{minutes}</span>
            <span className="hidden sm:block text-xs">دقیقه</span>
          </li>
          <li className="text-white font-bold text-base">:</li>
          <li className="rounded-md size-7 sm:size-11 bg-white text-black inline-flex items-center justify-center flex-col">
            <span className="font-bold">{seconds}</span>
            <span className="hidden sm:block text-xs">ثانیه</span>
          </li>
        </ul>
      );
    }
  };

  return (
    <section className="wrapper">
      <div className="container">
        <div className="flex flex-wrap items-center bg-gradient-to-r from-rose-800 to-rose-600 rounded-lg p-4">
          <div className="w-full flex justify-between items-center md:block sm:w-[200px] text-center sm:pe-4 mb-5 sm:mb-0">
            <h4 className="text-lg sm:text-xl font-bold text-white sm:mb-2">تخفیفات ویژه</h4>
            <p className="hidden md:block mb-5 text-white">فرصت های ویژه دختری را از دست ندید!</p>
            <Countdown date={Date.now() + 500000000} renderer={renderCountdown} />
          </div>
          <div className="w-full sm:w-[calc(100%-200px)]">
            {products?.length ? (
              <Swiper
                loop
                modules={[Pagination, Autoplay]}
                autoplay={{ delay: 5000 }}
                spaceBetween={15}
                speed={500}
                // pagination={{ clickable: true }}
                breakpoints={{
                  0: {
                    slidesPerView: 2.3,
                    spaceBetween: 8,
                    // centeredSlides: true,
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
              <>محصولی یافت نشد.</>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeSpecialOffers;
