'use client';

import { IDefaultComment } from '@/interfaces/IComments';
import CommentForm from './CommentForm';
import CommentItem from './CommentItem';

interface IProps {
  articleId?: string | null;
  productId?: string | null;
  categoryId?: string | null;
  commentsData: IDefaultComment[];
}

const ShowComments = ({ articleId, productId, categoryId, commentsData }: IProps) => {
  return (
    <section className="wrapper bg-slate-100 antialiased">
      <div className="container mx-auto">
        <p className="text-center text-lg sm:text-2xl lg:text-3xl font-black text-slate-800 dark:text-white mb-6 sm:mb-8 lg:mb-12">
          نظرات شما
        </p>

        <CommentForm articleId={articleId} productId={productId} categoryId={categoryId} />

        {commentsData?.length ? (
          commentsData.map((comment) => (
            <CommentItem
              key={comment.id}
              username={comment.username}
              content={comment.content}
              updatedAt={comment.updatedAt}
              adminAnswer={comment.adminAnswer}
            />
          ))
        ) : (
          <p className="text-red-500 border border-red-200 bg-red-100 p-3">
            هنوز کامنتی ثبت نشده است.
          </p>
        )}
      </div>
    </section>
  );
};

export default ShowComments;
