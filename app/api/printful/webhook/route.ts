import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { type, data } = body

    console.log('Printful Webhook Received:', { type, data })

    switch (type) {
      case 'package_shipped':
        await handlePackageShipped(data)
        break
      case 'package_returned':
        await handlePackageReturned(data)
        break
      case 'order_failed':
        await handleOrderFailed(data)
        break
      case 'order_canceled':
        await handleOrderCanceled(data)
        break
      default:
        console.log('Unhandled webhook type:', type)
    }

    return NextResponse.json({ success: true })
  } catch (error: any) {
    console.error('Printful Webhook Error:', error)
    return NextResponse.json(
      { error: 'Webhook processing failed' },
      { status: 500 }
    )
  }
}

async function handlePackageShipped(data: any) {
  const { order } = data

  await prisma.order.updateMany({
    where: {
      printfulOrderId: order.id.toString(),
    },
    data: {
      status: 'SHIPPED',
    },
  })

  console.log(`Order ${order.id} marked as shipped`)
}

async function handlePackageReturned(data: any) {
  const { order } = data

  await prisma.order.updateMany({
    where: {
      printfulOrderId: order.id.toString(),
    },
    data: {
      status: 'FAILED',
    },
  })

  console.log(`Order ${order.id} marked as returned`)
}

async function handleOrderFailed(data: any) {
  const { order } = data

  await prisma.order.updateMany({
    where: {
      printfulOrderId: order.id.toString(),
    },
    data: {
      status: 'FAILED',
    },
  })

  console.log(`Order ${order.id} marked as failed`)
}

async function handleOrderCanceled(data: any) {
  const { order } = data

  await prisma.order.updateMany({
    where: {
      printfulOrderId: order.id.toString(),
    },
    data: {
      status: 'CANCELLED',
    },
  })

  console.log(`Order ${order.id} marked as canceled`)
}
