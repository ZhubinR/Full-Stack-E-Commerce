'use client';

import { DataTable } from './DataTable';
import { columns } from './Columns';
import { IArticleNonContent } from '@/interfaces/IArticle';

interface IProps {
  articles: IArticleNonContent[];
}

const ShowArticlesList = ({ articles }: IProps) => {
  return <DataTable columns={columns()} data={articles} />;
};

export default ShowArticlesList;
