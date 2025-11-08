import Link from 'next/link';
import { Product } from '@/lib/types';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/products/${product.id}`}>
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 h-full">
        <div className="relative h-48 bg-gray-200">
          <div className="absolute inset-0 flex items-center justify-center text-gray-400">
            صورة المنتج
          </div>
        </div>
        
        <div className="p-4">
          <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2">
            {product.name}
          </h3>
          
          <p className="text-gray-600 text-sm mb-3 line-clamp-2">
            {product.description}
          </p>
          
          <div className="flex justify-between items-center">
            <span className="text-2xl font-bold text-blue-600">
              {product.price.toFixed(2)} ر.س
            </span>
            
            {product.stock > 0 ? (
              <span className="text-green-600 text-sm font-semibold">
                متوفر
              </span>
            ) : (
              <span className="text-red-600 text-sm font-semibold">
                غير متوفر
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
