import { GetHeaderCategories } from '@/actions/header';
import ShowHeader from './ShowHeader';
import { getCookieByKey } from '@/actions/cookie';

const Header = async () => {
  const categories = await GetHeaderCategories();
  const cookieValue = await getCookieByKey('token');

  return <ShowHeader categories={categories?.data || []} tokenFromCookie={cookieValue} />;
};

export default Header;
