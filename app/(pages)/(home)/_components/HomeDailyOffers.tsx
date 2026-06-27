'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import Countdown from 'react-countdown';
import ProductCard from '@/components/cards/ProductCard';
import { IHomeProduct } from '@/interfaces/IProduct';

interface IProps {
  products: IHomeProduct[];
}

const HomeDailyOffers = ({ products }: IProps) => {
  const renderCountdown = ({
    hours,
    minutes,
    seconds,
    completed,
  }: {
    hours: number;
    minutes: number;
    seconds: number;
    completed: boolean;
  }) => {
    if (completed) return <span>فرصت تخفیف تمام شد...</span>;

    return (
      <div
        className="flex items-center justify-center gap-3 bg-white shadow-xl rounded-xl p-3 sm:p-4"
        dir="ltr"
      >
        {[
          { value: hours, label: 'ساعت' },
          { value: minutes, label: 'دقیقه' },
          { value: seconds, label: 'ثانیه' },
        ].map((item, i) => (
          <div key={i} className="flex flex-col items-center justify-center relative">
            <span className="font-medium text-[#FFA700] text-lg sm:text-xl px-3 py-1 sm:py-2 bg-[#FFA700]/10 border border-[#FFA700] rounded-lg">
              {item.value.toLocaleString('fa-IR')}
            </span>
            <span className="hidden sm:block text-[14px] text-black mt-1">{item.label}</span>

            {/* جداکننده دو نقطه */}
            {i !== 2 && (
              <span className="absolute -right-2 top-3 text-[#FFA700] text-lg sm:text-xl">:</span>
            )}
          </div>
        ))}
      </div>
    );
  };

  return (
    <section className="wrapper py-5 sm:py-10">
      <div className="container">
        <div
          className="
            flex flex-col
            md:flex-row md:items-center
            bg-[#E84C88]/10 rounded-[32px] sm:rounded-[64px]
            p-4 sm:p-6 lg:p-8
            gap-6 md:gap-0
        "
        >
          {/* Pink left box */}
          <div
            className="
              w-full md:w-[270px]
              bg-[#E84C88]
              rounded-[24px] md:rounded-e-[32px]
              py-10 sm:py-16 lg:py-24
              flex flex-col items-center justify-center text-center
              text-white
            "
          >
            <h4 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-5 leading-relaxed">
              محصـولات تخفیف دار
            </h4>

            <Countdown date={Date.now() + 10000000} renderer={renderCountdown} />
          </div>

          {/* Slider */}
          <div className="w-full md:w-[calc(100%-270px)]">
            {products?.length > 0 ? (
              <Swiper
                loop
                modules={[Pagination, Autoplay]}
                autoplay={{ delay: 4000 }}
                spaceBetween={16}
                speed={600}
                breakpoints={{
                  0: { slidesPerView: 1.2, spaceBetween: 8 },
                  480: { slidesPerView: 2.2, spaceBetween: 10 },
                  640: { slidesPerView: 3, spaceBetween: 12 },
                  768: { slidesPerView: 2.2 },
                  992: { slidesPerView: 3 },
                  1280: { slidesPerView: 4 },
                }}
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

export default HomeDailyOffers;
