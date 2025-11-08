'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', phone: '', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">اتصل بنا</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Form */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold mb-6">أرسل لنا رسالة</h2>
            
            {submitted && (
              <div className="bg-green-100 text-green-800 p-4 rounded-lg mb-6">
                تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">الاسم *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">البريد الإلكتروني *</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">رقم الهاتف</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">الرسالة *</label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition"
              >
                إرسال الرسالة
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-8">
              <h2 className="text-2xl font-bold mb-6">معلومات التواصل</h2>
              
              <div className="space-y-4">
                <div>
                  <h3 className="font-bold text-lg mb-2">العنوان</h3>
                  <p className="text-gray-700">الرياض، المملكة العربية السعودية</p>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-2">الهاتف</h3>
                  <p className="text-gray-700" dir="ltr">+966 12 345 6789</p>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-2">البريد الإلكتروني</h3>
                  <p className="text-gray-700">info@mobilestore.com</p>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-2">ساعات العمل</h3>
                  <p className="text-gray-700">السبت - الخميس: 9:00 صباحاً - 10:00 مساءً</p>
                  <p className="text-gray-700">الجمعة: 2:00 مساءً - 10:00 مساءً</p>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 rounded-lg p-8">
              <h3 className="text-xl font-bold mb-4">هل لديك استفسار؟</h3>
              <p className="text-gray-700 mb-4">
                فريقنا جاهز للإجابة على جميع استفساراتكم ومساعدتكم في اختيار المنتج المناسب.
              </p>
              <p className="text-gray-700">
                لا تتردد في التواصل معنا عبر أي من قنوات التواصل المتاحة.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
