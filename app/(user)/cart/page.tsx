import MainLayout from '@/layouts/MainLayout';
import CartContent from './_components/CartContent';

export default function CartPage() {
  return (
    <MainLayout>
      <section className="wrapper bg-neutral-100">
        <div className="container">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">سبد خرید</h1>
            <p className="text-gray-600">بازبینی مجدد محصولات و سبد خرید شما</p>
          </div>

          <CartContent />
        </div>
      </section>
    </MainLayout>
  );
}
