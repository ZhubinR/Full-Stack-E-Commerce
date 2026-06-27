import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import MainLayout from '@/layouts/MainLayout';
import PageTitle, { IBreadCrumb } from '@/components/shared/PageTitle';
import { GetCategoryBySlug } from '@/actions/categories';
import { notFound } from 'next/navigation';
import '@/public/css/pageContent.css';
import ProductCard from '@/components/cards/ProductCard';
import type { IDefaultComment } from '@/interfaces/IComments';
import ShowComments from '@/components/comment/ShowComments';

interface IParams {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: IParams): Promise<Metadata> {
  const { slug } = await params;
  const category = await GetCategoryBySlug(slug);

  return {
    title: category?.data?.googleTitle || category?.data?.title,
    description: category?.data?.description || '',
    openGraph: {
      title: category?.data?.googleTitle || category?.data?.title,
      description: category?.data?.description,
      url: `${process.env.NEXT_PUBLIC_URL}/categories/${category?.data?.slug}`,
      images: [category?.data?.thumbnail || '/images/default-cover.jpg'],
    },
    alternates: {
      canonical: `${process.env.NEXT_PUBLIC_URL}/categories/${category?.data?.slug}`,
    },
  };
}

export default async function ChildCategoriesPage({ params }: IParams) {
  const { slug } = await params;
  const category = await GetCategoryBySlug(slug);

  if (!category?.data) return notFound();

  let ratings = [];
  if (category.data.comments?.length) {
    ratings = category.data.comments.map((comment) => {
      return comment.score || 0;
    });
  } else {
    ratings = [5];
  }
  const average = ~~(ratings?.reduce((a, b) => a + b) / ratings.length + 0.5);

  // users reviews
  const reviews = category?.data?.comments?.map((comment: IDefaultComment) => {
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
  });

  // Product Schema
  const jsonLd = {
    '@context': 'https://schema.org/',
    '@type': 'Product',
    name: category?.data?.googleTitle || category?.data?.title,
    image: category?.data?.thumbnail,
    brand: {
      '@type': 'Brand',
      name: 'دختری',
    },
    sku: category?.data?.id,
    mpn: category?.data?.id,
    offers: {
      '@type': 'Offer',
      url: `${process?.env?.NEXT_PUBLIC_URL}/categories/${category?.data?.slug}`,
      priceCurrency: 'IRR',
      price: '4000000',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      bestRating: '5',
      worstRating: '1',
      ratingValue: average.toFixed(2),
      ratingCount: `${category?.data?.comments?.length}`,
      reviewCount: `${category?.data?.comments?.length}`,
    },
    review: reviews,
  };

  const breadcrumbs: IBreadCrumb[] = [
    { id: 1, title: 'دختری', slug: '/' },
    { id: 2, title: 'دسته‌بندی‌ها', slug: '/categories' },
    ...(category.data.parentCategory
      ? [
          {
            id: 3,
            title: category.data.parentCategory.title,
            slug: `/categories/${category.data.parentCategory.slug}`,
          },
        ]
      : []),
    { id: 4, title: category.data.title, slug: `/categories/${category.data.slug}` },
  ];

  return (
    <MainLayout>
      <PageTitle title={category.data.title} list={breadcrumbs} smallTitle />

      <section className="pt-6 md:mt-8 pb-12 md:pb-16">
        <div className="container">
          {category?.data?.childCategories?.length ? (
            <div className="grid grid-cols-2 xs:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
              {category.data.childCategories.map((category) => (
                <Link
                  key={category.id}
                  href={`/categories/${category.slug}`}
                  className="p-4 bg-white border rounded-xl transition hover:border-primary"
                >
                  <figure>
                    <Image
                      src={category.thumbnail || '/images/default-cover.jpg'}
                      alt={category.title}
                      title={category.title}
                      width={300}
                      height={300}
                      className="aspect-square block w-full object-cover object-center rounded-lg"
                    />
                    <figcaption className="text-center mt-3 sm:mt-4">
                      <h2 className="text-sm sm:text-base font-medium">{category.title}</h2>
                    </figcaption>
                  </figure>
                </Link>
              ))}
            </div>
          ) : (
            <></>
          )}

          {category.data.products.length ? (
            <>
              <h2 className="mt-10 md:mt-12 mb-4 text-lg md:text-xl font-bold">
                محصولات {category.data.title}
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 mb-10 md:mb-12">
                {category.data.products.map((product) => (
                  <ProductCard
                    key={product.id}
                    category={category.data?.title || ''}
                    currentPrice={product.currentPrice}
                    oldPrice={product.oldPrice || 0}
                    thumbnail={product.thumbnail || '/images/default-cover.jpg'}
                    title={product.title}
                    url={`/products/${product.slug}`}
                    isAvailable={product.isAvailable}
                  />
                ))}
              </div>
            </>
          ) : (
            <></>
          )}

          {category?.data?.content !== null && (
            <div
              className={`pageContent ${category?.data?.childCategories?.length ? 'mt-10 md:mt-12' : ''}`}
              dangerouslySetInnerHTML={{ __html: `${category.data.content}` }}
            />
          )}
        </div>
      </section>

      <ShowComments categoryId={category?.data?.id} commentsData={category?.data?.comments || []} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </MainLayout>
  );
}
