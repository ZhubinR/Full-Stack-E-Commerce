import { ChevronLeft } from 'lucide-react';
import Link from 'next/link';

interface IProps {
  category: {
    id: string;
    title: string;
    slug: string;
    parentCategory: {
      id: string;
      title: string;
      slug: string;
      parentCategory: {
        id: string;
        title: string;
        slug: string;
      } | null;
    } | null;
  } | null;
  productTitle: string;
}

const ProductBreadCrumb = ({ category, productTitle }: IProps) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const itemListElement: any[] = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'دختری',
      item: `${process.env.NEXT_PUBLIC_URL}/`,
    },
  ];

  let position = 2;

  if (category?.parentCategory?.parentCategory) {
    itemListElement.push({
      '@type': 'ListItem',
      position: position++,
      name: category.parentCategory.parentCategory.title,
      item: `${process.env.NEXT_PUBLIC_URL}/categories/${category.parentCategory.parentCategory.slug}`,
    });
  }

  if (category?.parentCategory) {
    itemListElement.push({
      '@type': 'ListItem',
      position: position++,
      name: category.parentCategory.title,
      item: `${process.env.NEXT_PUBLIC_URL}/categories/${category.parentCategory.slug}`,
    });
  }

  if (category) {
    itemListElement.push({
      '@type': 'ListItem',
      position: position++,
      name: category.title,
      item: `${process.env.NEXT_PUBLIC_URL}/categories/${category.slug}`,
    });
  }

  itemListElement.push({
    '@type': 'ListItem',
    position: position++,
    name: productTitle,
    item: `${process.env.NEXT_PUBLIC_URL}/product/${category?.slug}`,
  });

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement,
  };

  return (
    <>
      <div className="whitespace-nowrap overflow-x-auto mb-6 md:mb-10 items-center text-sm text-gray-600">
        <Link href="/" className="text-xs md:text-sm inline-block hover:text-primary">
          دختری
        </Link>

        {category?.parentCategory?.parentCategory !== null ? (
          <>
            <ChevronLeft size={14} className="inline-block mx-1 sm:mx-2" />
            <Link
              href={`/categories/${category?.parentCategory?.parentCategory.slug}`}
              className="text-xs md:text-sm inline-block hover:text-primary"
            >
              {category?.parentCategory?.parentCategory.title}
            </Link>
          </>
        ) : (
          <></>
        )}

        {category?.parentCategory !== null ? (
          <>
            <ChevronLeft size={14} className="inline-block mx-1 sm:mx-2" />
            <Link
              href={`/categories/${category?.parentCategory.slug}`}
              className="text-xs md:text-sm inline-block hover:text-primary"
            >
              {category?.parentCategory.title}
            </Link>
          </>
        ) : (
          <></>
        )}

        <ChevronLeft size={14} className="inline-block mx-2" />
        <Link
          href={`/categories/${category?.slug}`}
          className="text-xs md:text-sm inline-block hover:text-primary"
        >
          {category?.title}
        </Link>
        <ChevronLeft size={16} className="inline-block mx-2" />
        <span className="text-xs md:text-sm inline-block text-primary">{productTitle}</span>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
};

export default ProductBreadCrumb;
