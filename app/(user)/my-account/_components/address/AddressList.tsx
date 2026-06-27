'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin } from 'lucide-react';
import AddAddressModal from './AddAddressModal';
import { IProvinceSchema } from '@/interfaces/IGeneral';
import { IUserAddress } from '@/interfaces/IUser';
import DeleteAddressBtn from './DeleteAddressBtn';
import EditAddressModal from './EditAddressModal';

interface IProps {
  provinces: IProvinceSchema[];
  addresses: IUserAddress[];
}

export default function AddressList({ provinces, addresses }: IProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2">
          <MapPin className="w-5 h-5" />
          آدرس‌های من
        </CardTitle>

        <AddAddressModal provinces={provinces || []} />
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {addresses.map((address) => (
            <div
              key={address.id}
              className="border rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-medium text-lg">{address.addressName}</h3>
                  </div>
                  <p className="text-sm text-gray-600 mb-1">گیرنده: {address.owner}</p>
                </div>
                <div className="flex gap-2">
                  <EditAddressModal currentAddress={address} provinces={provinces || []} />

                  <DeleteAddressBtn addressId={address.id} pageTitle={address.addresDetail} />
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-gray-700">{address.addresDetail}</p>
                <p className="text-sm text-gray-600">کد پستی: {address.postalCode}</p>
              </div>
            </div>
          ))}
        </div>

        {addresses.length === 0 && (
          <div className="text-center py-8">
            <MapPin className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">هیچ آدرسی یافت نشد</h3>
            <p className="text-gray-600 mb-4">برای ثبت سفارش، لطفاً آدرس خود را اضافه کنید.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
