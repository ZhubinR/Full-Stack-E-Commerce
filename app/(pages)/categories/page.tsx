import Image from 'next/image';
import Link from 'next/link';
import MainLayout from '@/layouts/MainLayout';
import PageTitle, { IBreadCrumb } from '@/components/shared/PageTitle';
import { GetParentCategories } from '@/actions/categories';

export default async function ParentCategoriesPage() {
  const categories = await GetParentCategories();

  const breadcrumbs: IBreadCrumb[] = [
    { id: 1, title: 'دختری', slug: '/' },
    { id: 2, title: 'دسته بندی محصولات', slug: '/categories' },
  ];

  return (
    <MainLayout>
      <PageTitle title="دسته بندی محصولات" list={breadcrumbs} smallTitle />

      <section className="pt-6 md:mt-8 pb-12 md:pb-16">
        <div className="container">
          {categories?.data?.length ? (
            <div className="grid grid-cols-2 xs:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
              {categories.data.map((category) => (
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
            <div>دسته بندی‌ ای یافت نشد!</div>
          )}
        </div>
      </section>
    </MainLayout>
  );
}
