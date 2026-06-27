'use client';

import Image from 'next/image';

import Image1 from '@/public/images/brand/brand.png';
import Image2 from '@/public/images/brand/brand1.png';
import Image3 from '@/public/images/brand/brand2.png';
import Image4 from '@/public/images/brand/brand3.png';
import Image5 from '@/public/images/brand/brand4.png';
import Image6 from '@/public/images/brand/brand5.png';
import Image7 from '@/public/images/brand/brand6.png';
import Image8 from '@/public/images/brand/brand7.png';

const HomeFeatures = () => {
  return (
    <section className="wrapper">
      <h3 className="font-bold lg:text-3xl text-xl text-center mb-8">برند ها</h3>
      <div className=" bg-primary/10 wrapper">
        <div className="container">
          <p className="text-center lg:text-[164px] text-[64px] font-bold opacity-5 mb-0">BRANDS</p>
          <div className="grid lg:grid-cols-4 gap-5 lg:px-64 md:grid-cols-3 grid-cols-2 lg:mt-[-120px] mb-16 relative z-[1]">
            <div className="flex items-center justify-center p-4 border rounded-md bg-white shadow-md">
              <Image src={Image1} alt="feature-image" />
            </div>
            <div className="flex items-center justify-center p-4 border rounded-md bg-white shadow-md">
              <Image src={Image2} alt="feature-image" />
            </div>
            <div className="flex items-center justify-center p-4 border rounded-md bg-white shadow-md">
              <Image src={Image3} alt="feature-image" />
            </div>
            <div className="flex items-center justify-center p-4 border rounded-md bg-white shadow-md">
              <Image src={Image4} alt="feature-image" />
            </div>
            <div className="flex items-center justify-center p-4 border rounded-md bg-white shadow-md">
              <Image src={Image5} alt="feature-image" />
            </div>
            <div className="flex items-center justify-center p-4 border rounded-md bg-white shadow-md">
              <Image src={Image6} alt="feature-image" />
            </div>
            <div className="flex items-center justify-center p-4 border rounded-md bg-white shadow-md">
              <Image src={Image7} alt="feature-image" />
            </div>
            <div className="flex items-center justify-center p-4 border rounded-md bg-white shadow-md">
              <Image src={Image8} alt="feature-image" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeFeatures;
