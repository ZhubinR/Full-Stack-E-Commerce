'use client';

import Image from 'next/image';
import Ads1 from '@/public/images/ads-01.png';
import Ads2 from '@/public/images/ads-02.png';
import Ads3 from '@/public/images/ads-03.png';
import Ads4 from '@/public/images/ads-04.png';

const HomeAds = () => {
  return (
    <section className="wrapper">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Image src={Ads2} alt="" />
          <Image src={Ads4} alt="" />
          <Image src={Ads1} alt="" />
          <Image src={Ads3} alt="" />
        </div>
      </div>
    </section>
  );
};

export default HomeAds;
