import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import DeleteAddressButton from './DeleteAddressButton';
import EditAddressButton from './EditAddressButton';
import type { ICity } from '@/interfaces/ICities';
import type { IProvince } from '@/interfaces/IProvince';

interface IProps {
  addressId: string;
  addressName: string;
  addresDetail: string;
  city: string;
  postalCode: string;
  owner: string;
  neighberhood: string;
  provincesId: number;
  citiesId: number;
  latitude?: number;
  longitude?: number;
  provinces: IProvince[];
  cities: ICity[];
}

export default function AddressCard({
  addressId,
  addressName,
  addresDetail,
  city,
  postalCode,
  owner,
  neighberhood,
  provincesId,
  citiesId,
  latitude,
  longitude,
  provinces,
  cities,
}: IProps) {
  return (
    <Card className="w-full max-w-md rounded-xl shadow-sm border border-accent/10 hover:shadow-md transition-shadow">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg text-primary">{addressName}</CardTitle>
        <CardDescription>گیرنده: {owner}</CardDescription>
      </CardHeader>

      <CardContent className="space-y-2 text-sm text-muted-foreground">
        <div>
          <span className="font-medium text-gray-800">آدرس:</span> {addresDetail}
        </div>
        <div>
          <span className="font-medium text-gray-800">محله:</span> {neighberhood}
        </div>
        <div>
          <span className="font-medium text-gray-800">شهر:</span> {city}
        </div>
        <div>
          <span className="font-medium text-gray-800">کد پستی:</span> {postalCode}
        </div>
        {latitude && longitude && (
          <div className="text-xs text-muted-foreground">
            <span className="font-medium text-gray-800">موقعیت:</span> {latitude.toFixed(4)},{' '}
            {longitude.toFixed(4)}
          </div>
        )}
      </CardContent>

      <CardFooter className="flex justify-end gap-2 pt-2">
        <EditAddressButton
          addressId={addressId}
          addresDetail={addresDetail}
          addressName={addressName}
          postalCode={postalCode}
          neighberhood={neighberhood}
          owner={owner}
          provincesId={provincesId}
          citiesId={citiesId}
          latitude={latitude}
          longitude={longitude}
          provinces={provinces}
          cities={cities}
        />
        <DeleteAddressButton itemName={addressName} addressId={addressId} />
      </CardFooter>
    </Card>
  );
}
