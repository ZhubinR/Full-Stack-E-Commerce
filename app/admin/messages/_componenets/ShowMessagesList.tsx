'use client';

import { IMessage } from '@/interfaces/IMessage';
import { columns } from './Columns';
import { DataTable } from './DataTable';

interface IProps {
  messages: IMessage[];
}

const ShowMessagesList = ({ messages }: IProps) => {
  return <DataTable columns={columns()} data={messages} />;
};

export default ShowMessagesList;
