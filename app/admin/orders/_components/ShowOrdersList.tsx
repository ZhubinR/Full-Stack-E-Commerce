'use client';

import { columns } from './Columns';
import { DataTable } from './DataTable';
import { IAdminOrders } from '@/interfaces/IUser';

interface IProps {
  orders: IAdminOrders[];
}

const ShowOrdersList = ({ orders }: IProps) => {
  return <DataTable columns={columns()} data={orders} />;
};

export default ShowOrdersList;
