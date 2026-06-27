'use client';

import Link from 'next/link';
import { useMemo } from 'react';
import Image from 'next/image';
import { ArrowDown, ArrowUp, Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';
import { Button } from '../ui/button';
import { useHeaderStore } from '@/store/header';

import LogoImage from '@/public/images/logo.svg';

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

const MobileMenu = ({ categories }: IData) => {
  const { showMobileMenu } = useHeaderStore();

  const categoriesData = useMemo(() => {
    return categories;
  }, [categories]);

  return (
    <aside
      className={`fixed w-72 top-0 ${showMobileMenu ? 'start-0' : '-start-96'}  h-svh bg-white rounded-e-lg z-[5] py-6 px-4 transition flex flex-col`}
    >
      <Link href="/" className="shrink-0 mb-8">
        <Image
          src={LogoImage}
          alt="دختری | Dokhtari"
          width={91}
          height={35}
          className="table m-auto"
        />
      </Link>

      <ul className="grow overflow-auto">
        {categoriesData?.map((category) => (
          <li key={category?.id} className="group/level1 mb-4 space-y-3">
            <div className="flex items-center justify-between">
              <Link
                className="text-zinc-800 inline-block font-bold transition hover:text-primary"
                href={`/categories/${decodeURI(category?.slug)}`}
              >
                {category?.title}
              </Link>
              <Button className="px-2" size="sm" variant="outline">
                <ArrowUp className="hidden group-hover/level1:inline-block" />
                <ArrowDown className="inline-block group-hover/level1:hidden" />
              </Button>
            </div>
            {category?.childCategories?.length ? (
              <div className="overflow-auto hidden group-hover/level1:block max-h-96 space-y-3">
                {category.childCategories.map((subCategory) => (
                  <div key={subCategory.id} className="group/level2">
                    <div className="flex items-center justify-between mb-3">
                      <Link
                        href={`/categories/${decodeURI(subCategory.slug)}`}
                        className="inline-block ps-2 border-s-2 border-red-500 font-medium text-black transition hover:text-primary"
                      >
                        {subCategory.title}
                      </Link>

                      {subCategory?.childCategories?.length ? (
                        <Button className="px-2 me-4" size="sm" variant="outline">
                          <ArrowUp className="hidden group-hover/level2:inline-block" />
                          <ArrowDown className="inline-block group-hover/level2:hidden" />
                        </Button>
                      ) : (
                        <></>
                      )}
                    </div>
                    {subCategory?.childCategories?.length ? (
                      <div className="overflow-auto ps-5 hidden group-hover/level2:block max-h-96">
                        {subCategory.childCategories.map((sub2) => (
                          <Link
                            key={sub2.id}
                            href={`/categories/${decodeURI(sub2.slug)}`}
                            className="text-zinc-600 text-sm transition hover:text-primary block mb-2"
                          >
                            {sub2.title}
                          </Link>
                        ))}
                      </div>
                    ) : (
                      <></>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <></>
            )}
          </li>
        ))}
        <li className="mt-2">
          <Link className="text-zinc-800 font-bold transition hover:text-primary" href="/articles">
            وبلاگ
          </Link>
        </li>
        <li className="mt-5">
          <Link className="text-zinc-800 font-bold transition hover:text-primary" href="/about">
            درباره ما
          </Link>
        </li>
        <li className="mt-5">
          <Link className="text-zinc-800 font-bold transition hover:text-primary" href="/contact">
            تماس با ما
          </Link>
        </li>
      </ul>

      <ul className="shrink-0 mt-8 flex items-center justify-around gap-4">
        <li>
          <a
            href="https://"
            target="_blank"
            className="transition text-zinc-800 hover:text-primary"
            rel="noopener noreferrer"
          >
            <Instagram />
          </a>
        </li>
        <li>
          <a
            href="https://"
            target="_blank"
            className="transition text-zinc-800 hover:text-primary"
            rel="noopener noreferrer"
          >
            <Facebook />
          </a>
        </li>
        <li>
          <a
            href="https://"
            target="_blank"
            className="transition text-zinc-800 hover:text-primary"
            rel="noopener noreferrer"
          >
            <Twitter />
          </a>
        </li>
        <li>
          <a
            href="https://"
            target="_blank"
            className="transition text-zinc-800 hover:text-primary"
            rel="noopener noreferrer"
          >
            <Linkedin />
          </a>
        </li>
      </ul>
    </aside>
  );
};

export default MobileMenu;
