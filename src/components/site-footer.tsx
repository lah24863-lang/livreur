import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200/80 bg-slate-50 text-slate-600">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="text-xl font-bold">
            <span className="text-orange-600">ALLO</span>
            <span className="text-slate-900 ml-1">DELIVERER</span>
          </div>
          <p className="mt-3 text-sm leading-7">
            Your trusted delivery partner in Marrakech, available 24/7 for all your needs.
          </p>
        </div>
        <div>
          <p className="font-semibold text-slate-900">Marketplace</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/" className="transition hover:text-orange-600">Home</Link></li>
            <li><Link href="/restaurants" className="transition hover:text-orange-600">Restaurants</Link></li>
            <li><Link href="/pharmacies" className="transition hover:text-orange-600">Pharmacies</Link></li>
            <li><Link href="/supermarkets" className="transition hover:text-orange-600">Supermarkets</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-slate-900">Company</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/about" className="transition hover:text-orange-600">About Us</Link></li>
            <li><Link href="/blog" className="transition hover:text-orange-600">Blog</Link></li>
            <li><Link href="/faq" className="transition hover:text-orange-600">FAQ</Link></li>
            <li><Link href="#" className="transition hover:text-orange-600">Terms & Conditions</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-slate-900">Get in Touch</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a href="tel:+212708561113" className="transition hover:text-orange-600">+212 708 561113</a></li>
            <li><a href="https://wa.me/212708561113" className="inline-flex items-center gap-2 transition hover:text-orange-600">
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-9.746 9.813c0 2.7.738 5.333 2.134 7.646L2.957 23.08l8.066-2.122a9.822 9.822 0 004.7 1.201h.005c5.487 0 9.96-4.479 9.98-9.979.015-2.607-.744-5.07-2.155-7.202-1.41-2.133-3.425-3.85-5.82-4.765-2.395-.914-5.031-.89-7.747.089zm0-2.452c3.159 0 6.253 1.232 8.52 3.428 2.266 2.197 3.518 5.15 3.518 8.242 0 6.552-5.338 11.89-11.893 11.89a11.815 11.815 0 01-5.675-1.438L1 24.9l2.89-8.414A11.738 11.738 0 011.135 11.866c0-6.552 5.338-11.89 11.893-11.89" />
              </svg>
              WhatsApp
            </a></li>
            <li><a href="https://www.instagram.com" className="transition hover:text-orange-600">Instagram</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-200/80 px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl text-center text-sm text-slate-500">
          <p>&copy; 2024 Allo Deliverer Kech. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
