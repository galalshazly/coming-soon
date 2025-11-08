import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">من نحن</h1>

        <div className="bg-white rounded-lg shadow-md p-8 space-y-6">
          <section>
            <h2 className="text-2xl font-bold mb-4">مرحباً بكم في متجر إكسسوارات الموبايل</h2>
            <p className="text-gray-700 leading-relaxed">
              نحن متجر متخصص في توفير أفضل إكسسوارات الهواتف المحمولة بأسعار منافسة وجودة عالية.
              نسعى دائماً لتقديم أحدث المنتجات وأفضل الخدمات لعملائنا الكرام.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">رؤيتنا</h2>
            <p className="text-gray-700 leading-relaxed">
              أن نكون الخيار الأول لكل من يبحث عن إكسسوارات الهواتف المحمولة في المنطقة،
              من خلال تقديم منتجات عالية الجودة وخدمة عملاء متميزة.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">مهمتنا</h2>
            <p className="text-gray-700 leading-relaxed">
              توفير تشكيلة واسعة من إكسسوارات الهواتف المحمولة الأصلية والمضمونة،
              مع ضمان أفضل الأسعار وأسرع خدمة توصيل.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">لماذا نحن؟</h2>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold">✓</span>
                <span>منتجات أصلية ومضمونة 100%</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold">✓</span>
                <span>أسعار منافسة وعروض مستمرة</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold">✓</span>
                <span>توصيل سريع لجميع المناطق</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold">✓</span>
                <span>خدمة عملاء متميزة</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold">✓</span>
                <span>ضمان على جميع المنتجات</span>
              </li>
            </ul>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
