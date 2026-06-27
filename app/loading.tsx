'use client';

import { LoaderCircle } from 'lucide-react';

export default function Loading() {
  return (
    <div className="fixed top-0 right-0 w-screen h-screen bg-primary/10 z-50 flex items-center justify-center text-xl font-bold text-secondary scroll-auto">
      <LoaderCircle className="animate-spin" />
    </div>
  );
}
