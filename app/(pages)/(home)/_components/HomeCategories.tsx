import Image from 'next/image';
import Link from 'next/link';
import { GetParentCategories } from '@/actions/categories';

const HomeCategories = async () => {
  const parentCategories = await GetParentCategories();

  return (
    <section className="container relative lg:mt-40">
      <Image
        src="/images/Subtract.svg"
        width={1920}
        height={200}
        alt="Categories Background"
        className="absolute hidden lg:block top-[-5.5rem] z-[-10] lg:left-0 lg:right-0 left-5 right-5 mx-auto"
      />

      <h2 className="text-center font-bold text-primary lg:text-white text-base sm:text-lg lg:text-2xl mb-6 sm:mb-10">
        دسته‌بندی ها
      </h2>
      <div>
        <div className=" gap-4 pb-12 lg:px-24  grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 overflow-auto md:overflow-[unset] md:flex md:items-start md:gap-6">
          {parentCategories?.data?.length ? (
            parentCategories.data.map((category) => (
              <Link
                key={category.id}
                href={`/categories/${category.slug}`}
                className="md:w-[unset] py-4 w-full rounded-3xl bg-white shadow-lg md:flex-1 inline-flex md:flex items-center justify-center flex-col text-center"
              >
                <Image
                  src={category.thumbnail || '/images/default-cover.jpg'}
                  alt={category.googleTitle || category.title}
                  title={category.googleTitle || category.title}
                  className="inline-block aspect-square rounded-lg w-16 h-16 sm:w-20 sm:h-20 lg:w-28 lg:h-28"
                  width={100}
                  height={100}
                />
                <h2 className="text-xs sm:text-sm whitespace-normal font-bold text-zinc-800 mt-3 mb-2">
                  {category.title}
                </h2>
                {/* <span className="text-zinc-500 text-xs">۲۴ محصول</span> */}
              </Link>
            ))
          ) : (
            <p className="text-zinc-600">دسته‌بندی‌ای یافت نشد...</p>
          )}
        </div>
      </div>
    </section>
  );
};

export default HomeCategories;
