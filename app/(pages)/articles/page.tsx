import MainLayout from '@/layouts/MainLayout';
import PageTitle, { IBreadCrumb } from '@/components/shared/PageTitle';
import BlogCard from '@/components/cards/BlogCard';
import { GetAllArticles } from '@/actions/articles';

export const metadata = {
  title: 'اخبار و مقالات | دختری',
  description: '',
  alternates: {
    canonical: `${process?.env?.NEXT_PUBLIC_URL}/articles`,
  },
};

export default async function BlogList() {
  const articles = await GetAllArticles();

  const breadcrumbs: IBreadCrumb[] = [
    { id: 1, title: 'دختری', slug: process.env.NEXT_PUBLIC_URL! },
    { id: 2, title: 'اخبار و مقالات', slug: `${process.env.NEXT_PUBLIC_URL}/articles` },
  ];
  return (
    <MainLayout>
      <PageTitle title="اخبار و مقالات" list={breadcrumbs} />
      <section className="wrapper">
        <div className="container">
          {articles?.data?.length ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {articles.data.map((article) => (
                <BlogCard
                  key={article.id}
                  title={article.title}
                  thumbnail={article.thumbnail || '/images/default-cover.jpg'}
                  updatedAt={article.updatedAt}
                  url={`${process.env.NEXT_PUBLIC_URL}/articles/${article.slug}`}
                />
              ))}
            </div>
          ) : (
            <p className="font-medium text-slate-700">مقاله ای یافت نشد!</p>
          )}
        </div>
      </section>

      {/* <section className="wrapper">
        <div className="container">
          <Pagination className="justify-center">
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious href="#" className="hover:bg-primary/15" />
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#" className="hover:bg-primary/15">
                  1
                </PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationEllipsis />
              </PaginationItem>
              <PaginationItem>
                <PaginationNext href="#" className="hover:bg-primary/15" />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      </section> */}
    </MainLayout>
  );
}
