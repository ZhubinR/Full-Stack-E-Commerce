import ProductCard from '@/components/cards/ProductCard';
import MainLayout from '@/layouts/MainLayout';
import ProductSidebar from './_components/ProductSidebar';
import ActiveFilters from './_components/ActiveFilters';
import PageTitle, { type IBreadCrumb } from '@/components/shared/PageTitle';
import { GetFilteredProducts, GetPriceRange } from '@/actions/products';
import { GetParentCategories } from '@/actions/categories';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';

interface ProductsPageProps {
  searchParams: Promise<{
    page?: string;
    category?: string;
    available?: string;
    discount?: string;
    minPrice?: string;
    maxPrice?: string;
  }>;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const currentPage = Number(params.page) || 1;
  const itemsPerPage = 20;
  const skip = (currentPage - 1) * itemsPerPage;

  // Build filters object
  const filters = {
    category: params.category,
    available: params.available === 'true',
    discount: params.discount === 'true',
    minPrice: params.minPrice ? Number(params.minPrice) : undefined,
    maxPrice: params.maxPrice ? Number(params.maxPrice) : undefined,
  };

  // Fetch data
  const [products, categories, priceRange] = await Promise.all([
    GetFilteredProducts(itemsPerPage, skip, filters),
    GetParentCategories(),
    GetPriceRange(),
  ]);

  const breadcrumbs: IBreadCrumb[] = [
    { id: 1, title: 'دختری', slug: '/' },
    { id: 2, title: 'لیست محصولات', slug: '/products' },
  ];

  const totalPages = products?.totalPages || 1;

  // Build query string for pagination
  const buildQueryString = (page: number) => {
    const query = new URLSearchParams();
    if (page > 1) query.set('page', page.toString());
    if (params.category) query.set('category', params.category);
    if (params.available) query.set('available', params.available);
    if (params.discount) query.set('discount', params.discount);
    if (params.minPrice) query.set('minPrice', params.minPrice);
    if (params.maxPrice) query.set('maxPrice', params.maxPrice);
    return query.toString() ? `?${query.toString()}` : '';
  };

  return (
    <MainLayout>
      <PageTitle
        title="لیست محصولات"
        list={breadcrumbs}
        smallTitle
        subTitle="ما در تلاشیم تا با ارائه بهترین تجهیزات پزشکی، سلامت و رفاه را به خانه‌های شما بیاوریم."
      />

      <section className="wrapper pb-12 md:pb-16 pt-9">
        <div className="container">
          <div className="flex flex-col md:flex-row gap-4 items-start">
            <div className="md:w-1/4 w-full space-y-4">
              <ActiveFilters categories={categories?.data || []} />
              <ProductSidebar
                categories={categories?.data || []}
                minPrice={priceRange.minPrice}
                maxPrice={priceRange.maxPrice}
              />
            </div>
            <div className="flex-1 w-full">
              {products?.data?.length ? (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-8">
                    {products.data.map((product) => (
                      <ProductCard
                        key={product.id}
                        title={product.title}
                        url={`${process.env.NEXT_PUBLIC_URL}/products/${product.slug}`}
                        category={product.category?.title || 'دسته بندی نشده'}
                        oldPrice={product.oldPrice || 0}
                        currentPrice={product.currentPrice}
                        thumbnail={product.thumbnail || '/images/default-cover.jpg'}
                        isAvailable={product.isAvailable}
                      />
                    ))}
                  </div>

                  {totalPages > 1 && (
                    <div className="flex justify-center">
                      <Pagination>
                        <PaginationContent>
                          {currentPage > 1 && (
                            <PaginationItem>
                              <PaginationPrevious
                                href={`/products${buildQueryString(currentPage - 1)}`}
                              />
                            </PaginationItem>
                          )}

                          {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                            let pageNumber;
                            if (totalPages <= 5) {
                              pageNumber = i + 1;
                            } else if (currentPage <= 3) {
                              pageNumber = i + 1;
                            } else if (currentPage >= totalPages - 2) {
                              pageNumber = totalPages - 4 + i;
                            } else {
                              pageNumber = currentPage - 2 + i;
                            }

                            return (
                              <PaginationItem key={pageNumber}>
                                <PaginationLink
                                  href={`/products${buildQueryString(pageNumber)}`}
                                  isActive={currentPage === pageNumber}
                                >
                                  {pageNumber}
                                </PaginationLink>
                              </PaginationItem>
                            );
                          })}

                          {currentPage < totalPages && (
                            <PaginationItem>
                              <PaginationNext
                                href={`/products${buildQueryString(currentPage + 1)}`}
                              />
                            </PaginationItem>
                          )}
                        </PaginationContent>
                      </Pagination>
                    </div>
                  )}
                </>
              ) : (
                <div className="text-center py-12 border rounded-lg bg-gray-50">
                  <p className="text-gray-600 text-lg mb-2">محصولی با این فیلترها یافت نشد!</p>
                  <p className="text-sm text-gray-500">لطفاً فیلترهای دیگری را امتحان کنید.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
