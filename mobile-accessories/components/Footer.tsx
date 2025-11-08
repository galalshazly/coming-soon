import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">متجر إكسسوارات الموبايل</h3>
            <p className="text-gray-400">
              نوفر أفضل إكسسوارات الهواتف المحمولة بأسعار منافسة وجودة عالية
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">روابط سريعة</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-400 hover:text-white transition">
                  الرئيسية
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-gray-400 hover:text-white transition">
                  المنتجات
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-400 hover:text-white transition">
                  من نحن
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-white transition">
                  اتصل بنا
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">تواصل معنا</h3>
            <ul className="space-y-2 text-gray-400">
              <li>البريد الإلكتروني: info@mobilestore.com</li>
              <li>الهاتف: 0123456789</li>
              <li>العنوان: الرياض، المملكة العربية السعودية</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 متجر إكسسوارات الموبايل. جميع الحقوق محفوظة.</p>
          <Link 
            href="/admin" 
            className="text-gray-600 hover:text-gray-400 text-sm mt-2 inline-block"
          >
            لوحة التحكم
          </Link>
        </div>
      </div>
    </footer>
  );
}
