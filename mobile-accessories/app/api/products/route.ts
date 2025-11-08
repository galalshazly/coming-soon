import { NextRequest, NextResponse } from 'next/server';
import { readData, writeData } from '@/lib/db';
import { Product } from '@/lib/types';

export async function GET(request: NextRequest) {
  const products = readData('products.json');
  const searchParams = request.nextUrl.searchParams;
  const category = searchParams.get('category');
  const featured = searchParams.get('featured');
  
  let filteredProducts = products;
  
  if (category) {
    filteredProducts = filteredProducts.filter((p: Product) => p.category === category);
  }
  
  if (featured === 'true') {
    filteredProducts = filteredProducts.filter((p: Product) => p.featured);
  }
  
  return NextResponse.json(filteredProducts);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const products = readData('products.json');
  
  const newProduct: Product = {
    id: Date.now().toString(),
    ...body,
  };
  
  products.push(newProduct);
  writeData('products.json', products);
  
  return NextResponse.json(newProduct, { status: 201 });
}
