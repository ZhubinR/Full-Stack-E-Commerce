import { Suspense } from 'react';
import PaymentVerification from './_components/PaymentVerification';

export default function PaymentVerifyPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <Suspense fallback={<div>در حال بررسی پرداخت...</div>}>
        <PaymentVerification />
      </Suspense>
    </div>
  );
}
