'use client';
import ProductCard from '@/components/cards/ProductCard';
import { IProductNonContent } from '@/interfaces/IProduct';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';

interface IProps {
  products: IProductNonContent[];
}

export default function RelatedProducts({ products }: IProps) {
  return (
    <section className="mt-16">
      <h2 className="text-2xl font-bold mb-6">محصولات مرتبط</h2>

      {/* <div className="hidden md:grid grid-cols-3 lg:grid-cols-4 gap-6"> */}
      {/* {products.map((product) => (
          <ProductCard
            key={product.id}
            title={product.title}
            url={`/products/${product.slug}`}
            category={product.category?.title || ''}
            oldPrice={product.oldPrice || product.currentPrice}
            currentPrice={product.currentPrice}
            thumbnail={product.thumbnail || '/images/product-01.jpg'}
          />
        ))} 
        </div>
        */}

      {products.length ? (
        <Swiper
          loop
          modules={[Pagination, Autoplay]}
          autoplay={{ delay: 5000 }}
          spaceBetween={15}
          speed={500}
          // pagination={{ clickable: true }}
          breakpoints={{
            0: {
              slidesPerView: 1.4,
            },
            420: {
              slidesPerView: 2,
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
          {products.map((product) => (
            <SwiperSlide key={product.id}>
              <ProductCard
                title={product.title}
                url={`/products/${product.slug}`}
                category={product.category?.title || ''}
                oldPrice={product.oldPrice || product.currentPrice}
                currentPrice={product.currentPrice}
                thumbnail={product.thumbnail || '/images/product-01.jpg'}
                isAvailable={product.isAvailable}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      ) : (
        <p className="text-neutral-700">محصول مرتبطی یافت نشد!</p>
      )}
    </section>
  );
}
