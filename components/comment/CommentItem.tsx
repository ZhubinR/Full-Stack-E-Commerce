import Image from 'next/image';
import LogoImage from '@/public/images/favicon.ico';
import AvatarImage from '@/public/images/user-avatar.svg';
// import { DateToJalali } from '@/utils/dateToJalali';

interface IProps {
  username: string;
  content: string;
  updatedAt: Date;
  adminAnswer: string | null;
}

const CommentItem = ({ username, content, adminAnswer }: IProps) => {
  return (
    <div className="comment-item p-6 text-base bg-white rounded-2xl dark:bg-stone-800 shadow-md mb-6">
      <div className="flex justify-between items-center md:mb-1">
        <p className="inline-flex items-center me-3 text-sm text-stone-800 dark:text-white font-semibold">
          <Image
            className="me-2 w-8 h-8 rounded-full"
            src={AvatarImage}
            width={32}
            height={32}
            alt={username}
            title={username}
          />
          {username}
        </p>
        {/* <p className="text-sm text-gray-600 dark:text-gray-400">
          <time dateTime={String(updatedAt)} title={DateToJalali({ date: updatedAt })}>
            {DateToJalali({ date: updatedAt })}
          </time>
        </p> */}
      </div>
      <p className="text-gray-500 dark:text-gray-400 text-sm xl:text-base">{content}</p>

      {adminAnswer !== null && (
        <div className="mx-4 sm:mx-8 lg:mx-10 xl:mx-12 mt-8 border-[1px] border-stone-300 py-4 px-5 rounded-2xl">
          <div className="flex justify-between items-center mb-3 md:mb-4">
            <div className="inline-flex items-center me-3 text-sm text-stone-800 dark:text-white font-semibold">
              <Image
                className="me-2 size-8 rounded-full border"
                width={32}
                height={32}
                src={LogoImage}
                alt="پاسخ دختری"
              />
              پاسخ دختری
            </div>
          </div>
          <p className="text-gray-500 dark:text-gray-400 text-sm xl:text-base">{adminAnswer}</p>
        </div>
      )}
    </div>
  );
};

export default CommentItem;
