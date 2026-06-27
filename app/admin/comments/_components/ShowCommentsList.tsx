'use client';

import { DataTable } from './DataTable';
import { columns } from './Columns';
import { IComment } from '@/interfaces/IComments';

interface IProps {
  comments: IComment[];
}

const ShowCommentsList = ({ comments }: IProps) => {
  return <DataTable columns={columns()} data={comments} />;
};

export default ShowCommentsList;
