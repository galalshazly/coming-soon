import { NextRequest, NextResponse } from 'next/server';
import { readData, writeData } from '@/lib/db';
import { Category } from '@/lib/types';

export async function GET() {
  const categories = readData('categories.json');
  return NextResponse.json(categories);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const categories = readData('categories.json');
  
  const newCategory: Category = {
    id: body.id || Date.now().toString(),
    ...body,
  };
  
  categories.push(newCategory);
  writeData('categories.json', categories);
  
  return NextResponse.json(newCategory, { status: 201 });
}
