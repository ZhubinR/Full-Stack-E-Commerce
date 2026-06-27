import '@/public/css/pageContent.css';
import { GetArticleBySlug, GetRelatedArticles } from '@/actions/articles';
import PageTitle, { IBreadCrumb } from '@/components/shared/PageTitle';
import MainLayout from '@/layouts/MainLayout';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
// import BlogCard from '@/components/cards/BlogCard';
import ShowComments from '@/components/comment/ShowComments';
import RelatedArticles from './_components/RelatedArticles';

interface IProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: IProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await GetArticleBySlug(decodeURI(slug));

  return {
    title: article?.data?.googleTitle || article?.data?.title,
    description: article?.data?.description,
    openGraph: {
      title: article?.data?.googleTitle || article?.data?.title,
      description: article?.data?.description,
      url: `${process.env.NEXT_PUBLIC_URL}/articles/${article?.data?.slug}`,
      images: [article?.data?.thumbnail || '/images/default-cover.jpg'],
    },
    alternates: {
      canonical: `${process.env.NEXT_PUBLIC_URL}/articles/${article?.data?.slug}`,
    },
  };
}

export default async function ArticleSinglePage({ params }: IProps) {
  const { slug } = await params;
  const article = await GetArticleBySlug(decodeURI(slug));

  if (!article?.data) return notFound();

  const relatedArticles = await GetRelatedArticles(4);

  // Blog Schema
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${process.env.NEXT_PUBLIC_API_URL}/articles/${article.data.slug}`,
    },
    headline: `${article.data.googleTitle || article.data.title}`,
    description: `${article.data.description}`,
    image: `${article.data.thumbnail}`,
    author: {
      '@type': 'Organization',
      name: `دختری`,
      url: `${process.env.NEXT_PUBLIC_API_URL}`,
    },
    publisher: {
      '@type': 'Organization',
      name: `دختری`,
      logo: {
        '@type': 'ImageObject',
        url: `${process.env.NEXT_PUBLIC_API_URL}/images/logo.svg`,
      },
    },
    datePublished: `${article.data.createdAt}`,
    dateModified: `${article.data.updatedAt}`,
  };

  const breadcrumbs: IBreadCrumb[] = [
    { id: 1, title: 'دختری', slug: process.env.NEXT_PUBLIC_URL! },
    { id: 2, title: 'مقالات', slug: `${process.env.NEXT_PUBLIC_URL}/articles` },
    {
      id: 3,
      title: article.data.title,
      slug: `${process.env.NEXT_PUBLIC_URL}/articles/${article.data.slug}`,
    },
  ];

  return (
    <MainLayout>
      <PageTitle title={article.data.title} list={breadcrumbs} smallTitle={true} />

      <section className="wrapper">
        <div className="container">
          <div className="overflow-hidden rounded-2xl sm:float-end sm:ms-4 mb-6 sm:mb-4 w-full sm:w-96 sm:h-80 max-h-72 sm:max-h-none">
            <Image
              src={article.data.thumbnail || '/images/default-cover.jpg'}
              alt={article.data.googleTitle || ''}
              title={article.data.googleTitle || ''}
              className="block w-full h-full object-cover object-center max-h-72 sm:max-h-none"
              width={360}
              height={280}
              loading="lazy"
            />
          </div>

          <article
            className="prose prose-lg max-w-none pageContent"
            dangerouslySetInnerHTML={{ __html: `${article.data.content}` }}
          />
        </div>
      </section>

      <RelatedArticles articles={relatedArticles?.data || []} />

      <ShowComments articleId={article.data.id} commentsData={article.data.comments || []} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </MainLayout>
  );
}
