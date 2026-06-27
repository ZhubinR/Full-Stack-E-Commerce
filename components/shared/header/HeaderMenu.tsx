'use client';

import { useOverlayStore } from '@/store/overlay';
import Link from 'next/link';
import { useMemo, useEffect } from 'react';
import { usePathname } from 'next/navigation';

interface IMenu {
  id: string;
  title: string;
  slug: string;
}

interface ICategory extends IMenu {
  childCategories: ICategory[];
}

type IData = {
  categories?: ICategory[];
};

const HeaderMenu = ({ categories }: IData) => {
  const { setShowOverlay } = useOverlayStore();
  const pathname = usePathname();

  const onEnterMenu = () => {
    setShowOverlay(true);
  };

  const onLeaveMenu = () => {
    setShowOverlay(false);
  };

  useEffect(() => {
    setShowOverlay(false);
  }, [pathname, setShowOverlay]);

  const categoriesData = useMemo(() => {
    return categories;
  }, [categories]);

  return (
    <nav className="hidden lg:block bg-neutral-800">
      <div className="container">
        <ul className="flex items-center relative">
          {categoriesData?.map((category) => (
            <li
              key={category?.id}
              onMouseEnter={onEnterMenu}
              onMouseLeave={onLeaveMenu}
              className="group"
            >
              <Link
                className="text-white font-medium transition hover:text-primary inline-block px-4 py-3"
                href={`/categories/${decodeURI(category?.slug)}`}
              >
                {category?.title}
              </Link>
              {category?.childCategories && (
                <div className="absolute w-full p-5 start-0 top-full bg-white rounded-b-lg flex flex-wrap max-h-[600px] overflow-auto gap-6 transition invisible opacity-0 translate-y-3 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0">
                  {category.childCategories.map((subCategory) => (
                    <div key={subCategory.id} className="flex min-w-44 flex-col">
                      <Link
                        href={`/categories/${decodeURI(subCategory.slug)}`}
                        className="inline-block ps-2 border-s-2 border-red-500 font-bold text-black"
                      >
                        {subCategory.title}
                      </Link>
                      {subCategory?.childCategories && (
                        <div className="mt-4 flex flex-col gap-3">
                          {subCategory.childCategories.map((sub2) => (
                            <Link
                              key={sub2.id}
                              href={`/categories/${decodeURI(sub2.slug)}`}
                              className="text-zinc-600 text-sm transition hover:text-primary"
                            >
                              {sub2.title}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </li>
          ))}
          <li>
            <Link
              className="text-white font-medium transition hover:text-primary inline-block px-4 py-3"
              href="/articles"
            >
              وبلاگ
            </Link>
          </li>
          <li>
            <Link
              className="text-white font-medium transition hover:text-primary inline-block px-4 py-3"
              href="/about"
            >
              درباره ما
            </Link>
          </li>
          <li>
            <Link
              className="text-white font-medium transition hover:text-primary inline-block px-4 py-3"
              href="/contact"
            >
              تماس با ما
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default HeaderMenu;
