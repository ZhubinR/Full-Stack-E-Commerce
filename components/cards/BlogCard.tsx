import Image from 'next/image';
import Link from 'next/link';
import { DateToYearJalali } from '@/utils/dateToJalali';

interface IProps {
  title: string;
  url: string;
  thumbnail: string;
  updatedAt: Date;
}

const BlogCard = ({ thumbnail, title, url, updatedAt }: IProps) => {
  return (
    <div className="relative overflow-hidden group">
      <figure className="bg-white rounded-lg border border-zinc-300 max-w-80 p-3">
        <Image
          src={thumbnail}
          alt={title}
          title={title}
          width={280}
          height={160}
          className="table mx-auto aspect-[16/12] rounded-lg mb-4"
        />
        <figcaption>
          <h3 className="text-zinc-900 font-bold transition group-hover:text-primary mb-2">
            {title}
          </h3>
          <p className="text-sm font-light text-zinc-500 mb-0">
            <DateToYearJalali date={updatedAt} />
          </p>
        </figcaption>
      </figure>
      <Link href={url} className="absolute top-0 start-0 w-full h-full"></Link>
    </div>
  );
};

export default BlogCard;
