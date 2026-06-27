export const dynamic = 'force-dynamic';

import { GetProvinces } from '@/actions/general';
import CheckoutContent from './_components/CheckoutContent';
import BuyerLayout from '@/layouts/BuyerLayout';
import { GetUserAddresses } from '@/actions/user/address';
import { JwtDecodedValue } from '@/lib/jwt';

export default async function CheckoutPage() {
  const jwt = await JwtDecodedValue();
  const { provinces } = await GetProvinces();
  const { data: userAddresses } = await GetUserAddresses();

  return (
    <BuyerLayout>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">تسویه حساب</h1>
          <p className="text-gray-600">تکمیل اطلاعات و پرداخت سفارش</p>
        </div>

        <CheckoutContent
          provinces={provinces || []}
          userAddresses={userAddresses || []}
          userMobileValue={jwt?.mobile || ''}
        />
      </div>
    </BuyerLayout>
  );
}
