export const toPersianNumbers = (input: string | number): string => {
  const persianNumbers = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return String(input).replace(/\d/g, (match) => persianNumbers[parseInt(match)]);
};
