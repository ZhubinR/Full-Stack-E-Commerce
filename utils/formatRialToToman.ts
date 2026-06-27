import { toPersianNumbers } from './toPersianNumbers';

export const formatRialToToman = (price: string | number): string => {
  const dividedPrice = Math.round(Number(price) / 10);
  return toPersianNumbers(dividedPrice.toLocaleString('en-US')); // Convert to Persian numbers
};

// export const formatRialToToman = (price: string | number): string => {
//   const dividedPrice = Math.round(Number(price) / 10);
//   return dividedPrice.toLocaleString('en-US');
// };
