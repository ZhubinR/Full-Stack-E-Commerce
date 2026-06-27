'use client';

export default function CallCTA() {
  return (
    <a
      href="tel:+989126659618"
      rel="noopener noreferrer"
      className="fixed end-8 start-8 bottom-12 w-fit mx-auto z-50 group"
    >
      <div className="relative py-2 px-4 flex items-center justify-center bg-primary text-white rounded-full shadow-xl transition-transform duration-300 hover:scale-110">
        {/* <PhoneCall className="w-6 h-6 transition-all duration-300 group-hover:rotate-12" /> */}
        خرید محصول
        {/* Outer ring animation */}
        <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-75 animate-slow-ping"></span>
      </div>
    </a>
  );
}
