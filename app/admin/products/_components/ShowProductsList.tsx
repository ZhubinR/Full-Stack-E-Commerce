'use client';

import { IProductNonContent } from '@/interfaces/IProduct';
import { columns } from './Columns';
import { DataTable } from './DataTable';

interface IProps {
  products: IProductNonContent[];
}

const ShowProductsList = ({ products }: IProps) => {
  return <DataTable columns={columns()} data={products} />;
};

export default ShowProductsList;
