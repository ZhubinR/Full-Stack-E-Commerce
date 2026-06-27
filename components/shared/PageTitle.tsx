import Link from 'next/link';

export interface IBreadCrumb {
  id?: number;
  // اختیاری، برای JSON-LD
  title: string;
  slug: string;
}

type IProps = {
  title: string;
  list: IBreadCrumb[];
  smallTitle?: boolean;
  subTitle?: string;
};

const PageTitle = ({ title, list, smallTitle = false }: IProps) => {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: list.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.title,
      item: `${process.env.NEXT_PUBLIC_URL}${item.slug}`,
    })),
  };

  return (
    <section className="md:mt-8">
      <div className="container">
        {/*       
          <div className="text-center md:text-right mb-8 md:mb-0">
            {subTitle && (
              <p className="mt-3 text-lg md:text-xl text-white/90">
                {subTitle}
              </p>
            )}
          </div> */}

        <nav aria-label="Breadcrumb">
          <ol className="flex items-center justify-center md:justify-start flex-wrap gap-3 text-sm font-medium">
            {list.map((item, index) => (
              <li key={item.id || index} className="flex items-center">
                <Link href={item.slug} className="text-neutral-400 last:text-primary">
                  {item.title}
                </Link>

                {/* فلش بین آیتم‌ها (آخرین آیتم نداشته باشه) */}
                {index < list.length - 1 && (
                  <svg
                    className="w-3 h-3 mx-3 text-neutral-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      d="M15 19l-7-7 7-7"
                    />
                  </svg>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1
          className={`${smallTitle ? 'text-2xl md:text-3xl' : 'text-3xl md:text-4xl lg:text-5xl'} font-bold mt-5`}
        >
          {title}
        </h1>
      </div>

      {/* JSON-LD برای سئو */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </section>
  );
};

export default PageTitle;
