'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Thumbs, Autoplay, Navigation } from 'swiper/modules';
import type { Swiper as SwiperClass } from 'swiper/types';
import ImageGallery from './ImageGallery';

interface GallerySwiperProps {
  images: string[];
  aparatVideo: string | null;
}

export const GallerySwiper = ({ images, aparatVideo }: GallerySwiperProps) => {
  // const [thumbsSwiper, setThumbsSwiper] = useState<any>(null);
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperClass | null>(null);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);

  if (!images || images.length === 0) return null;

  return (
    <>
      <ImageGallery
        images={images}
        isOpen={isGalleryOpen}
        onClose={() => setIsGalleryOpen(false)}
      />

      <div className="w-full overflow-hidden">
        {/* Main Swiper */}
        <Swiper
          modules={[Thumbs, Autoplay, Navigation]}
          spaceBetween={10}
          loop
          thumbs={{ swiper: thumbsSwiper }}
          autoplay={{ delay: 5000 }}
          speed={500}
          navigation={{
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
          }}
          className="mb-4 rounded-xl overflow-hidden"
        >
          {aparatVideo === null || aparatVideo === '' ? (
            <></>
          ) : (
            <SwiperSlide>
              <div className="w-full" dangerouslySetInnerHTML={{ __html: aparatVideo }} />
            </SwiperSlide>
          )}
          {images.map((img, idx) => (
            <SwiperSlide key={idx}>
              <Image
                src={img}
                alt={`gallery-${idx}`}
                width={600}
                height={600}
                className="w-full !max-w-72 sm:!max-w-[unset] mx-auto aspect-square object-cover object-center cursor-pointer"
                onClick={() => setIsGalleryOpen(true)}
              />
            </SwiperSlide>
          ))}
          <div className="swiper-button-next"></div>
          <div className="swiper-button-prev"></div>
        </Swiper>

        {/* Thumbnail Swiper */}
        <Swiper
          onSwiper={setThumbsSwiper}
          spaceBetween={10}
          slidesPerView={Math.min(images.length, 5)}
          watchSlidesProgress
          modules={[Thumbs]}
          className="rounded-md"
        >
          {aparatVideo === null || aparatVideo === '' ? (
            <></>
          ) : (
            <SwiperSlide className="cursor-pointer">
              <div className="relative max-h-[72px] aspect-square bg-black/70 flex items-center justify-center rounded-md">
                <span className="text-white text-xs">🎬 ویدیو</span>
              </div>
            </SwiperSlide>
          )}

          {images.map((img, idx) => (
            <SwiperSlide key={idx} className="cursor-pointer">
              <Image
                src={img}
                alt={`thumb-${idx}`}
                width={64}
                height={64}
                className="block size-12 sm:size-16 mx-auto aspect-square object-cover object-center rounded-md border"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </>
  );
};
