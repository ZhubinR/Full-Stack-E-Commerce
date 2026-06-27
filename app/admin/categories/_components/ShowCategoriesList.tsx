'use client';

import { ICategoryNonContent } from '@/interfaces/ICategory';
import { DataTable } from './DataTable';
import { columns } from './Columns';

interface IProps {
  categories: ICategoryNonContent[];
}

const ShowCategoriesList = ({ categories }: IProps) => {
  return <DataTable columns={columns()} data={categories} />;
};

export default ShowCategoriesList;
