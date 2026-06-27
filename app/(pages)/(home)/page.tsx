import 'swiper/css';
// import 'swiper/css/pagination';
import 'swiper/css/autoplay';

import MainLayout from '@/layouts/MainLayout';
import HomeSlider from './_components/HomeSlider';
import HomeCategories from './_components/HomeCategories';
// import HomeSpecialOffers from './_components/HomeSpecialOffers';
import HomeShowProducts from './_components/HomeShowProducts';
// import HomeAds from './_components/HomeAds';
import HomeFeatures from './_components/HomeFeatures';
import HomeBlog from './_components/HomeBlog';
import { GetHomeData } from '@/actions/header';
import { toast } from '@/hooks/use-toast';
import HomeDailyOffers from './_components/HomeDailyOffers';
// import { GetAllBrands } from '@/actions/brands';
// import HomeShowBrands from './_components/HomeShowBrands';

const HomePage = async () => {
  const { success, data } = await GetHomeData();

  if (!success) {
    toast({
      title: 'خطا در دریافت اطلاعات!',
    });
  }
  // const lastProducts = await GetRelatedProducts(15);
  // const popularProducts = await GetPopularProducts(15);
  // const discountProducts = await GetDiscountProducts(15);
  // const sliders = await GetSliders();
  // const brands = await GetAllBrands();

  return (
    <MainLayout>
      <HomeSlider sliders={data?.sliders || []} />
      <HomeCategories />
      <div className="container">
        <p className="text-[#081035] text-center my-12 px-4 md:px-0 lg:max-w-[820px] text-base font-medium mx-auto">
          &quot;زیبایی، ظرافتی‌ست که با «دختری» معنا پیدا می‌کند.&quot; <br />
          در «دختری»، ما باور داریم آرایش فقط رنگ نیست؛ هنری‌ست برای بیان احساس و اعتمادبه‌نفس.
          مجموعه‌ای از برترین محصولات آرایشی را با دقت انتخاب کرده‌ایم تا تجربه‌ای لوکس، ماندگار و
          درخشان برای شما خلق کنیم.
        </p>
      </div>
      {data?.dailyProducts?.length === 0 ? (
        <></>
      ) : (
        <HomeDailyOffers products={data?.dailyProducts || []} />
      )}
      <HomeShowProducts
        sectionTitle="محصولات پرفروش"
        moreBtnUrl="/products"
        grayBg={true}
        products={data?.popularProducts || []}
      />
      {/* <HomeSpecialOffers products={data?.discountProducts || []} /> */}
      {/* <HomeAds /> */}
      {/* <HomeShowProducts
        sectionTitle="آخرین محصولات"
        moreBtnUrl="/products"
        grayBg={true}
        products={data?.lastProducts || []}
      /> */}
      <HomeFeatures />
      {/* <HomeShowBrands brands={brands?.data || []} /> */}
      <HomeBlog />
    </MainLayout>
  );
};

export default HomePage;
