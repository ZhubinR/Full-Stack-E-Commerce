'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeftIcon } from 'lucide-react';
import { IBrandNonContent } from '@/interfaces/IBrand';

interface IProps {
  sectionTitle?: string;
  moreBtnUrl?: string;
  grayBg?: boolean;
  brands: IBrandNonContent[];
}

const HomeShowBrands = ({
  sectionTitle = 'برندها',
  moreBtnUrl = '/brands',
  grayBg = false,
  brands,
}: IProps) => {
  if (!brands?.length) return null;

  return (
    <section className={`wrapper ${grayBg ? 'bg-neutral-100' : 'bg-white'}`}>
      <div className="container">
        <div className="flex items-center justify-between mb-6 sm:mb-8">
          <h2 className="text-base sm:text-lg lg:text-xl text-black font-bold">{sectionTitle}</h2>
          <Link
            href={moreBtnUrl}
            className="text-rose-600 font-bold inline-flex items-center gap-1"
          >
            نمایش همه
            <ChevronLeftIcon size={16} />
          </Link>
        </div>
        <Swiper
          loop
          modules={[Pagination, Autoplay]}
          autoplay={{ delay: 5000 }}
          spaceBetween={15}
          speed={500}
          pagination
          breakpoints={{
            0: {
              slidesPerView: 2,
            },
            620: {
              slidesPerView: 3,
            },
            768: {
              slidesPerView: 4,
            },
            991: {
              slidesPerView: 5,
            },
            1280: {
              slidesPerView: 6,
            },
          }}
        >
          {brands.map((brand) => (
            <SwiperSlide key={brand.id}>
              <div className="bg-white border rounded-lg shadow-sm p-4 flex flex-col items-center justify-start text-center min-h-[192px]">
                <Image
                  src={brand.thumbnail ?? '/placeholder.svg'}
                  alt={brand.title}
                  width={100}
                  height={60}
                  className="object-contain mb-2"
                />

                <p className="text-sm font-medium">{brand.title}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default HomeShowBrands;
