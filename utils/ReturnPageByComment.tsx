import { IComment } from '@/interfaces/IComments';
import Link from 'next/link';

export const PageObjectByComment = ({ comment }: { comment: IComment }) => {
  if (comment.articles !== null)
    return {
      title: comment.articles.title,
      url: `/articles/${comment.articles.slug}`,
    };

  if (comment.product !== null)
    return {
      title: comment.product.title,
      url: `/products/${comment.product.slug}`,
    };

  if (comment.category !== null)
    return {
      title: comment.category.title,
      url: `/categories/${comment.category.slug}`,
    };
};

const ReturnPageByComment = ({ comment }: { comment: IComment }) => {
  if (comment.articles !== null)
    return (
      <Link
        href={`/articles/${comment.articles.slug}`}
        className="text-blue-600 hover:underline"
        target="_blank"
      >
        {comment.articles.title}
      </Link>
    );

  if (comment.product !== null)
    return (
      <Link
        href={`/products/${comment.product.slug}`}
        className="text-blue-600 hover:underline"
        target="_blank"
      >
        {comment.product.title}
      </Link>
    );

  if (comment.category !== null)
    return (
      <Link
        href={`/categories/${comment.category.slug}`}
        className="text-blue-600 hover:underline"
        target="_blank"
      >
        {comment.category.title}
      </Link>
    );
};

export default ReturnPageByComment;
