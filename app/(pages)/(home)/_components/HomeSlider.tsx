'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectCoverflow } from 'swiper/modules';

import 'swiper/css/effect-coverflow';

import Slide1 from '@/public/images/slide-05.jpeg';
import Slide2 from '@/public/images/slide-01.jpeg';
import Slide3 from '@/public/images/slide-02.png';
import Slide4 from '@/public/images/slide-03.png';
import Slide5 from '@/public/images/slide-04.png';
import { ISlider } from '@/interfaces/ISlider';
// import { ChevronLeft, ChevronRight } from 'lucide-react';

interface IProps {
  sliders: ISlider[];
}

const HomeSlider = ({ sliders }: IProps) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const useDynamicSlides = sliders.length >= 1;
  const staticSlides = [Slide1, Slide4, Slide2, Slide5, Slide3];

  // const prevRef = useRef(null);
  // const nextRef = useRef(null);

  return (
    <section className="home_intro wrapper container-fluid !px-0">
      <Swiper
        className="relative home_slider"
        slidesPerView={1.1}
        centeredSlides={true}
        loop
        effect={'coverflow'}
        grabCursor={true}
        coverflowEffect={{
          rotate: 20,
          stretch: 0,
          depth: 30,
          modifier: 1,
          slideShadows: true,
        }}
        modules={[Pagination, Autoplay, EffectCoverflow]}
        autoplay={{ delay: 5000 }}
        spaceBetween={10}
        speed={500}
        // navigation={{
        //   prevEl: prevRef.current,
        //   nextEl: nextRef.current,
        // }}
        // pagination={{ clickable: true }}
      >
        {useDynamicSlides
          ? sliders.map((slide) => (
              <SwiperSlide key={slide.id}>
                <Link href={slide.url} className="block">
                  <Image
                    src={isMobile ? slide.mobileUrl : slide.desktopUrl}
                    alt={slide.alt || 'slider image'}
                    width={isMobile ? 600 : 1900}
                    height={isMobile ? 500 : 600}
                    quality={100}
                    priority
                    sizes="100vw"
                    className="block w-full aspect-[3/2] sm:aspect-[3/1] object-cover object-center rounded-lg"
                  />
                </Link>
              </SwiperSlide>
            ))
          : staticSlides.map((src, index) => (
              <SwiperSlide key={index}>
                <Image
                  src={src}
                  alt="dokhtari"
                  quality={100}
                  priority
                  sizes="100vw"
                  className="block w-full aspect-[3/2] sm:aspect-[3/1] object-cover object-center rounded-lg"
                />
              </SwiperSlide>
            ))}
        {/* <div className="absolute bottom-4 lg:right-24 right-12 z-50 flex space-x-4">
          <div className="swiper-button-prev">
            <span className="cursor-pointer text-text-black p-2">
              <ChevronRight className="bg-[#e5e5e572] rounded-md" />
            </span>
          </div>
          <div className="swiper-button-next">
            <span className="cursor-pointer text-text-black p-2">
              <ChevronLeft className="bg-[#e5e5e572] rounded-md" />
            </span>
          </div>
        </div> */}
      </Swiper>
    </section>
  );
};
export default HomeSlider;
