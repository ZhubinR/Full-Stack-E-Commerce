import Link from 'next/link';
import { Instagram, Phone, Mail } from 'lucide-react';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-[#F5F6F9] wrapper lg:py-12 lg:pt-16 text-[#081035]" dir="rtl">
      <div className="container">
        <div className="flex flex-wrap -mx-3 md:-mx-4">
          {/* <div className="w-full lg:w-1/4 mb-12 sm:mb-8 lg:mb-0 px-3 md:px-4">
            <h3 className="text-lg font-bold mb-2 md:mb-4">خبرنامه</h3>
            <p className="text-gray-300 mb-4">برای اطلاع از آخرین تخفیف‌ها عضو خبرنامه ما شوید</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="ایمیل خود را وارد کنید"
                className="bg-white/10 px-4 py-2 rounded-lg flex-1 text-right"
              />
              <button className="bg-primtext-primary px-4 py-2 rounded-lg bg-primary transition-colors">
                عضویت
              </button>
            </div>
          </div> */}

          <div className="w-1/2 lg:w-1/4 mb-12 sm:mb-8 lg:mb-0 px-3 md:px-4">
            <h3 className="text-lg font-bold mb-4">
              لینک هـای
              <span className="text-primary"> مهم</span>
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/products" className="hover:text-primary transition-colors">
                  محصولات
                </Link>
              </li>
              <li>
                <Link href="/articles" className="hover:text-primary transition-colors">
                  بلاگ
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-primary transition-colors">
                  درباره ما
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary transition-colors">
                  تماس با ما
                </Link>
              </li>
            </ul>
          </div>

          <div className="w-full lg:w-1/4 mb-12 sm:mb-8 lg:mb-0 px-3 md:px-4 flex flex-col items-center">
            <Image
              src={`/images/logo.svg`}
              width={120}
              height={120}
              alt="logo"
              className=" mix-blend-multiply"
            />

            <div className="flex items-center gap-2 mb-3 md:mb-4 ">
              <div className="bg-primary rounded-lg p-3">
                <Phone className="h-5 w-5 text-white " />
                <a
                  href="tel:+989126659618"
                  rel="noopener noreferrer nofollow"
                  className="hover:underline"
                ></a>
              </div>

              <div className="bg-primary rounded-lg p-3">
                <Mail className="h-5 w-5 text-white" />
                <a
                  href="mailto:info@dokhtari.com"
                  rel="noopener noreferrer nofollow"
                  className="text-blue-500 hover:underline"
                ></a>
              </div>

              <div className="bg-primary rounded-lg p-3">
                <a
                  href="https://www.instagram.com/bavin_kala"
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="hover:text-primary transition-colors"
                >
                  <Instagram className="h-6 w-6 text-white" />
                </a>
              </div>
            </div>

            <div className="flex items-center gap-2 mb-3 md:mb-4">
              <span>تهران‌، شهرک غرب</span>
            </div>
          </div>

          <div className="w-full lg:w-1/4 mb-12 sm:mb-8 lg:mb-0 px-3 md:px-4">enamad</div>
          <div className="w-1/2 lg:w-1/4 mb-12 sm:mb-8 lg:mb-0 px-3 md:px-4">
            <h3 className="text-lg font-bold mb-4">
              دسته‌بندی‌
              <span className="text-primary"> محصولات </span>
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/categories/hair-care"
                  className="hover:text-primary transition-colors "
                >
                  مراقبت از مو
                </Link>
              </li>
              <li>
                <Link href="/categories/perfume" className="hover:text-primary transition-colors">
                  عطر و ادکلن
                </Link>
              </li>
              <li>
                <Link href="/categories/skin-care" className="hover:text-primary transition-colors">
                  مراقبت پوست
                </Link>
              </li>
              <li>
                <Link
                  href="/categories/supplement"
                  className="hover:text-primary transition-colors"
                >
                  مکمل ها
                </Link>
              </li>
              <li>
                <Link href="/categories/makeup" className="hover:text-primary transition-colors">
                  آرایشی
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 sm:mt-8 lg:mt-12 flex flex-col sm:flex-row items-center sm:justify-between gap-3 opacity-60">
          <p className="mb-0">
            &copy; کلیه حقوق برای <Link href="/">دختری</Link> محفوظ است.
          </p>
          <a
            href="https://navidbehroozi.ir"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-primary"
          >
            طراحی و اجرا
          </a>
        </div>
      </div>
    </footer>
  );
}
