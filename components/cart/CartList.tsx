'use client';

import Image from 'next/image';
import EmptyCartImage from '@/public/images/NoItemsCart.svg';
import { toPersianNumbers } from '@/utils/toPersianNumbers';
import { Button } from '../ui/button';
import { formatRialToToman } from '@/utils/formatRialToToman';
import CartCard from './CartCard';
import { useRouter } from 'next/navigation';
import { IUserCart } from '@/interfaces/ICart';
import { useHeaderStore } from '@/store/header';

interface IProps {
  cartItems: IUserCart[];
}

const CartList = ({ cartItems }: IProps) => {
  const router = useRouter();
  const { setShowCartAside } = useHeaderStore();

  // محاسبه جمع کل
  const total = cartItems.reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 1), 0);
  const formattedTotal = toPersianNumbers(formatRialToToman(total));

  const onAddToCartHandler = () => {
    setShowCartAside(false);
    router.push('/cart');
  };

  return (
    <div className="space-y-4">
      {cartItems.length === 0 ? (
        <div className="flex flex-col items-center text-center text-muted-foreground pb-8 space-y-4">
          <Image
            src={EmptyCartImage}
            width={250}
            height={200}
            alt="سبد خرید شما خالی است"
            title="سبد خرید شما خالی است"
          />
          سبد خرید شما خالی است.
        </div>
      ) : (
        <>
          <ul className="divide-y">
            {cartItems.map((item) => (
              <CartCard key={item.id} {...item} />
            ))}
          </ul>
          <div className="flex justify-between items-center border-t pt-4 mt-2">
            <span className="font-medium">جمع کل:</span>
            <span className="font-bold">{formattedTotal} تومان</span>
          </div>
          <Button className="w-full mt-2" onClick={onAddToCartHandler}>
            ادامه فرآیند خرید
          </Button>
        </>
      )}
    </div>
  );
};

export default CartList;
