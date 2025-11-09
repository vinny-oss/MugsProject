// Shared TypeScript types for the application

export interface Design {
  id: string
  userId?: string
  prompt: string
  imageUrl: string
  printFileUrl?: string
  mugSize: 'OZ_11' | 'OZ_15'
  mugColor: string
  imageScale: number
  imageX: number
  imageY: number
  textOverlay?: string
  createdAt: Date
  updatedAt: Date
}

export interface Product {
  id: string
  printfulId: string
  name: string
  description?: string
  thumbnailUrl?: string
  variants: ProductVariant[]
}

export interface ProductVariant {
  id: string
  productId: string
  printfulId: string
  name: string
  size: 'OZ_11' | 'OZ_15'
  color: string
  price: number
  currency: string
}

export interface CartItem {
  id: string
  userId?: string
  sessionId?: string
  designId: string
  variantId: string
  quantity: number
  design: Design
}

export interface Order {
  id: string
  userId?: string
  customerEmail: string
  customerName: string
  shippingAddress1: string
  shippingAddress2?: string
  shippingCity: string
  shippingState?: string
  shippingZip: string
  shippingCountry: string
  subtotal: number
  shipping: number
  tax: number
  total: number
  currency: string
  status: OrderStatus
  paymentStatus: PaymentStatus
  stripePaymentId?: string
  printfulOrderId?: string
  items: OrderItem[]
  createdAt: Date
  updatedAt: Date
}

export interface OrderItem {
  id: string
  orderId: string
  designId: string
  variantId: string
  quantity: number
  price: number
  design: Design
  variant: ProductVariant
}

export type OrderStatus = 'PENDING' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED' | 'FAILED'
export type PaymentStatus = 'PENDING' | 'PAID' | 'FAILED' | 'REFUNDED'
export type MugSize = 'OZ_11' | 'OZ_15'

export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface GenerateImageRequest {
  prompt: string
  userId?: string
}

export interface GenerateImageResponse {
  success: boolean
  design?: {
    id: string
    imageUrl: string
    prompt: string
    revisedPrompt?: string
  }
  error?: string
}
