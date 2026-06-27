'use client';

import { ChangeEvent, useMemo, useState } from 'react';
import { Input } from '../../ui/input';
import { Search } from 'lucide-react';
import Link from 'next/link';

interface IProps {
  allPages: {
    id: string;
    title: string;
    slug: string;
  }[];
}

const HeaderSearch = ({ allPages }: IProps) => {
  const [inputValue, setInputValue] = useState<string>('');
  const [showResult, setShowResult] = useState<boolean>(false);

  const onInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setShowResult(true);
    setInputValue(e.target.value);

    if (e.target.value.length < 1) {
      setShowResult(false);
    }
  };

  const resultData = useMemo(() => {
    const filteredPages = allPages.filter((page) => {
      return page.title.includes(inputValue);
    });
    return filteredPages;
  }, [inputValue, allPages]);

  return (
    <div className="relative w-full md:max-w-72 lg:max-w-96">
      <form className="relative">
        <Search className="absolute start-3 top-2 text-zinc-500" size={18} />
        <Input
          className="w-full ps-10"
          placeholder="جست‌و‌جو ..."
          value={inputValue}
          onChange={onInputChange}
        />
      </form>
      {showResult && (
        <ul className="absolute top-full start-0 w-full max-h-96 overflow-auto bg-white rounded-b-lg shadow-md p-4 space-y-3">
          {resultData?.length ? (
            resultData.map((page, index) => (
              <li key={index}>
                <Link
                  href={page.slug}
                  className="inline-flex items-center gap-2 transition text-zinc-700 hover:text-blue-600"
                >
                  <Search size={12} />
                  {page.title}
                </Link>
              </li>
            ))
          ) : (
            <li className="text-zinc-600">موردی یافت نشد...</li>
          )}
        </ul>
      )}
    </div>
  );
};

export default HeaderSearch;
