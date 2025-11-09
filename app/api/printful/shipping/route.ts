import { NextRequest, NextResponse } from 'next/server'
import { calculateShipping } from '@/lib/printful'
import { z } from 'zod'

const shippingSchema = z.object({
  recipient: z.object({
    name: z.string(),
    address1: z.string(),
    address2: z.string().optional(),
    city: z.string(),
    state_code: z.string().optional(),
    country_code: z.string(),
    zip: z.string(),
    email: z.string().email(),
  }),
  items: z.array(
    z.object({
      variantId: z.number(),
      quantity: z.number(),
      files: z.array(
        z.object({
          url: z.string(),
        })
      ),
    })
  ),
})

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { recipient, items } = shippingSchema.parse(body)

    const rates = await calculateShipping(recipient, items)

    return NextResponse.json({
      success: true,
      rates,
    })
  } catch (error: any) {
    console.error('Shipping Calculation Error:', error)

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid input', details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: error.message || 'Failed to calculate shipping' },
      { status: 500 }
    )
  }
}
