import { format } from 'date-fns-jalali';
import { toPersianNumbers } from './toPersianNumbers';

export const DateToJalali = ({ date, isEnValue = false }: { date: Date; isEnValue?: boolean }) => {
  if (date === undefined || date === null) return '';

  // const myDate = parseISO(stringDate);
  // const jalaliDate = format(date, 'yy/MM/dd - HH:mm');
  // const stringDate = format(date, 'eeee, dd MMMM yyyy');
  const jalaliDate = format(date, 'yyyy/MM/dd - HH:mm');

  if (isEnValue) return jalaliDate;

  const persianLettersDate = toPersianNumbers(jalaliDate);
  return persianLettersDate;
};

export const DateToYearJalali = ({ date }: { date: Date }) => {
  if (date === undefined || date === null) return '';

  const monthName = format(date, 'MMMM'); // نام ماه به فارسی
  const year = format(date, 'yyyy'); // سال

  const persianMonth = toPersianNumbers(monthName);
  const persianYear = toPersianNumbers(year);

  return `${persianMonth} ${persianYear}`;
};
