'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Header() {
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const updateCartCount = () => {
      const cart = JSON.parse(localStorage.getItem('cart') || '[]');
      const count = cart.reduce((sum: number, item: any) => sum + item.quantity, 0);
      setCartCount(count);
    };

    updateCartCount();
    window.addEventListener('cartUpdated', updateCartCount);
    return () => window.removeEventListener('cartUpdated', updateCartCount);
  }, []);

  return (
    <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold hover:text-blue-200 transition">
            متجر إكسسوارات الموبايل
          </Link>
          
          <nav className="hidden md:flex gap-6">
            <Link href="/" className="hover:text-blue-200 transition">
              الرئيسية
            </Link>
            <Link href="/products" className="hover:text-blue-200 transition">
              المنتجات
            </Link>
            <Link href="/about" className="hover:text-blue-200 transition">
              من نحن
            </Link>
            <Link href="/contact" className="hover:text-blue-200 transition">
              اتصل بنا
            </Link>
          </nav>

          <Link 
            href="/cart" 
            className="relative bg-white text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-50 transition font-semibold"
          >
            السلة
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
        </div>

        <nav className="md:hidden flex gap-4 mt-4 justify-center">
          <Link href="/" className="hover:text-blue-200 transition text-sm">
            الرئيسية
          </Link>
          <Link href="/products" className="hover:text-blue-200 transition text-sm">
            المنتجات
          </Link>
          <Link href="/about" className="hover:text-blue-200 transition text-sm">
            من نحن
          </Link>
          <Link href="/contact" className="hover:text-blue-200 transition text-sm">
            اتصل بنا
          </Link>
        </nav>
      </div>
    </header>
  );
}
