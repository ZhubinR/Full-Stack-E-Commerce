'use client';

import { formatRialToToman } from '@/utils/formatRialToToman';
import { toPersianNumbers } from '@/utils/toPersianNumbers'; // Import the utility function
import { LucideShoppingBag } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

interface IProps {
  title: string;
  url: string;
  thumbnail: string;
  category: string;
  oldPrice: number;
  currentPrice: number;
  isAvailable: boolean;
}

const ProductCard = ({ currentPrice, oldPrice, thumbnail, title, url, isAvailable }: IProps) => {
  const formattedOldPrice = toPersianNumbers(formatRialToToman(oldPrice));
  const formattedCurrentPrice = toPersianNumbers(formatRialToToman(currentPrice));

  return (
    <div className="relative group">
      <figure className="h-full bg-white rounded-[48px] shadow-lg  p-5">
        <Image
          src={thumbnail}
          alt={title}
          title={title}
          width={260}
          height={260}
          className="table mx-auto mb-3 aspect-square"
        />
        <figcaption>
          {/* <p className="text-xs font-light text-zinc-600 mb-2">{category}</p> */}
          <h3 className="text-[#081035] text-base font-medium transition group-hover:text-primary whitespace-normal line-clamp-2 h-16">
            {title}
          </h3>
          <div className="text-end">
            {isAvailable ? (
              <div className="flex items-center justify-between">
                <div className="p-3 bg-neutral-200 rounded-[1.15rem]">
                  <LucideShoppingBag size={20} className="text-[#081035]" />
                </div>
                <div className="w-full">
                  <del className="block me-5 text-zinc-400 text-sm font-light h-[21px]">
                    {oldPrice > 0 ? formattedOldPrice : ''}
                  </del>
                  <p className="flex items-center justify-end gap-1 mb-0 text-lg text-primary">
                    <span className=" font-bold">{formattedCurrentPrice}</span>
                    <svg width={20} height={20} className="scale-150 fill-primary">
                      <use href="#toman" />
                    </svg>
                  </p>
                </div>
              </div>
            ) : (
              <p>ناموجود</p>
            )}
          </div>
        </figcaption>
      </figure>
      <Link href={url} className="absolute top-0 start-0 w-full h-full"></Link>
    </div>
  );
};

export default ProductCard;
