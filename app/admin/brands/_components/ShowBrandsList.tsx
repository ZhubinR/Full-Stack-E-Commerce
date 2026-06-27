'use client';

import { DataTable } from './DataTable';
import { columns } from './Columns';
import { IBrandNonContent } from '@/interfaces/IBrand';

interface IProps {
  brands: IBrandNonContent[];
}

const ShowBrandsList = ({ brands }: IProps) => {
  return <DataTable columns={columns()} data={brands} />;
};

export default ShowBrandsList;
