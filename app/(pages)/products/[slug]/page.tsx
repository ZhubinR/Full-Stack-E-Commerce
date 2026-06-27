import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { GetProductBySlug, GetRelatedProducts } from '@/actions/products';
import { IDefaultComment } from '@/interfaces/IComments';
import MainLayout from '@/layouts/MainLayout';
import { formatRialToToman } from '@/utils/formatRialToToman';
import { toPersianNumbers } from '@/utils/toPersianNumbers';
import RelatedProducts from './_components/RelatedProducts';
import AddToCartBtn from './_components/AddToCartBtn';
import { IProductNonContent } from '@/interfaces/IProduct';
import ProductBreadCrumb from './_components/ProductBreadcrumb';
import ProductContent from './_components/ProductContent';
// import CallCTA from '@/components/shared/CallCta';

// GallerySwiper && RelatedProducts
import 'swiper/css';
import 'swiper/css/thumbs';
import 'swiper/css/autoplay';
import 'swiper/css/navigation';
import '@/public/css/pageContent.css';
// import 'swiper/css/pagination';

interface IProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: IProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await GetProductBySlug(slug);

  return {
    title: product?.data?.googleTitle || product?.data?.title,
    description: product?.data?.description || '',
    openGraph: {
      title: product?.data?.googleTitle || product?.data?.title,
      description: product?.data?.description,
      url: `${process.env.NEXT_PUBLIC_URL}/products/${product?.data?.slug}`,
      images: [product?.data?.thumbnail || '/images/default-cover.jpg'],
    },
    alternates: {
      canonical: `${process.env.NEXT_PUBLIC_URL}/products/${product?.data?.slug}`,
    },
  };
}

export default async function ProductSinglePage({ params }: IProps) {
  const slug = (await params).slug;
  const product = await GetProductBySlug(slug);
  if (!product?.data) return notFound();

  let relatedProducts: IProductNonContent[] = [];
  if (product.data.categoryId) {
    const response = await GetRelatedProducts(product.data.categoryId, 20);
    relatedProducts = (response?.data || []) as IProductNonContent[];
  } else {
    relatedProducts = [];
  }

  const formattedOldPrice = toPersianNumbers(formatRialToToman(product.data.oldPrice || 0));
  const formattedCurrentPrice = toPersianNumbers(formatRialToToman(product.data.currentPrice));

  // محاسبه درصد تخفیف
  const discountPercentage =
    ((product.data.oldPrice! - product.data.currentPrice) / product.data.oldPrice!) * 100 || 0;
  const roundedDiscount = Math.round(discountPercentage);

  let ratings = [];
  if (product.data.comments?.length) {
    ratings = product.data.comments.map((comment) => {
      return comment.score || 0;
    });
  } else {
    ratings = [5];
  }
  const average = ~~(ratings?.reduce((a, b) => a + b) / ratings.length + 0.5);

  // users reviews
  const reviews =
    product?.data?.comments?.map((comment: IDefaultComment) => {
      return {
        '@type': 'Review',
        name: comment.username,
        reviewBody: comment.content,
        reviewRating: {
          '@type': 'Rating',
          ratingValue: comment.score,
          bestRating: '5',
          worstRating: '1',
        },
        datePublished: comment.createdAt,
        author: {
          '@type': 'Person',
          name: comment.username,
        },
      };
    }) ?? [];

  // Product Schema
  const jsonLd = {
    '@context': 'https://schema.org/',
    '@type': 'Product',
    name: product?.data?.googleTitle || product?.data?.title,
    image: product?.data?.thumbnail,
    brand: {
      '@type': 'Brand',
      name: 'دختری',
    },
    sku: product?.data?.id,
    mpn: product?.data?.id,
    offers: {
      '@type': 'Offer',
      url: `${process?.env?.NEXT_PUBLIC_URL}/products/${product?.data?.slug}`,
      priceCurrency: 'IRR',
      price: String(product.data.currentPrice) || '4000000',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      bestRating: '5',
      worstRating: '1',
      ratingValue: average.toFixed(2),
      ratingCount: `${product?.data?.comments?.length}`,
      reviewCount: `${product?.data?.comments?.length}`,
    },
    review: reviews,
  };

  return (
    <MainLayout>
      <section className="container mx-auto px-4 my-8 md:my-12">
        <ProductBreadCrumb category={product.data.category} productTitle={product.data.title} />
        <ProductContent product={product.data} />
        <RelatedProducts products={(relatedProducts as IProductNonContent[]) || []} />
      </section>

      <div className="flex md:hidden items-center justify-between fixed bottom-0 start-0 w-full py-3 px-4 bg-white shadow-lg shadow-black z-10">
        {product.data.isAvailable ? (
          <AddToCartBtn
            productId={product.data.id}
            currentPrice={product.data.currentPrice}
            oldPrice={product.data.oldPrice}
            productName={product.data.title}
            hasVariants
            thumbnail={product.data.thumbnail || '/placeholder.svg'}
          />
        ) : (
          <span className="font-bold text-base text-rose-600">ناموجود</span>
        )}

        <div className="mb-0">
          {product.data.oldPrice !== null && (
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-500 sm:text-base line-through inline-flex items-center gap-1 me-1">
                {formattedOldPrice}
                <svg width={15} height={15} fill="#6b7280" className="scale-125">
                  <use href="#toman" />
                </svg>
              </span>
              <span className="bg-red-500 text-white text-xs font-bold py-1 px-2 rounded">
                {toPersianNumbers(roundedDiscount)}%
              </span>
            </div>
          )}
          <div className="text-xl lg:text-2xl font-bold text-primary flex items-center gap-2">
            {formattedCurrentPrice}
            <svg width={15} height={15} fill="#fe5856" className="scale-150">
              <use href="#toman" />
            </svg>
          </div>
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </MainLayout>
  );
}
