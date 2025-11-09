import { NextRequest, NextResponse } from 'next/server'
import { getProducts, getProduct } from '@/lib/printful'

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const productId = searchParams.get('id')

    if (productId) {
      const product = await getProduct(parseInt(productId))
      return NextResponse.json({ success: true, product })
    }

    const products = await getProducts()
    return NextResponse.json({ success: true, products })
  } catch (error: any) {
    console.error('Printful Products API Error:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to fetch products' },
      { status: 500 }
    )
  }
}
