'use client';

import { ISlider } from '@/interfaces/ISlider';
import { DataTable } from './DataTable';
import { columns } from './Columns';

interface IProps {
  sliders: ISlider[];
}

const ShowSlidersList = ({ sliders }: IProps) => {
  return <DataTable columns={columns()} data={sliders} />;
};

export default ShowSlidersList;
