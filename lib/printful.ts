import axios from 'axios'

if (!process.env.PRINTFUL_API_KEY) {
  throw new Error('Missing PRINTFUL_API_KEY environment variable')
}

const printfulClient = axios.create({
  baseURL: 'https://api.printful.com',
  headers: {
    'Authorization': `Bearer ${process.env.PRINTFUL_API_KEY}`,
    'Content-Type': 'application/json',
  },
})

// Printful product IDs for mugs (11oz and 15oz white mugs)
export const PRINTFUL_MUG_PRODUCTS = {
  MUG_11OZ_WHITE: 19, // 11oz white mug
  MUG_15OZ_WHITE: 20, // 15oz white mug
}

export interface PrintfulProduct {
  id: number
  name: string
  variants: PrintfulVariant[]
}

export interface PrintfulVariant {
  id: number
  name: string
  price: string
  currency: string
  size: string
  color: string
}

export interface ShippingRate {
  id: string
  name: string
  rate: string
  currency: string
}

export interface PrintfulOrderItem {
  variantId: number
  quantity: number
  files: Array<{
    url: string
  }>
}

export interface PrintfulOrderRecipient {
  name: string
  address1: string
  address2?: string
  city: string
  state_code?: string
  country_code: string
  zip: string
  email: string
}

export async function getProducts() {
  try {
    const response = await printfulClient.get('/store/products')
    return response.data.result
  } catch (error: any) {
    console.error('Printful API Error (getProducts):', error.response?.data || error.message)
    throw new Error('Failed to fetch products from Printful')
  }
}

export async function getProduct(productId: number) {
  try {
    const response = await printfulClient.get(`/store/products/${productId}`)
    return response.data.result
  } catch (error: any) {
    console.error('Printful API Error (getProduct):', error.response?.data || error.message)
    throw new Error('Failed to fetch product from Printful')
  }
}

export async function getVariant(variantId: number) {
  try {
    const response = await printfulClient.get(`/store/variants/${variantId}`)
    return response.data.result
  } catch (error: any) {
    console.error('Printful API Error (getVariant):', error.response?.data || error.message)
    throw new Error('Failed to fetch variant from Printful')
  }
}

export async function calculateShipping(
  recipient: PrintfulOrderRecipient,
  items: PrintfulOrderItem[]
) {
  try {
    const response = await printfulClient.post('/shipping/rates', {
      recipient,
      items,
    })
    return response.data.result
  } catch (error: any) {
    console.error('Printful API Error (calculateShipping):', error.response?.data || error.message)
    throw new Error('Failed to calculate shipping rates')
  }
}

export async function createOrder(
  recipient: PrintfulOrderRecipient,
  items: PrintfulOrderItem[],
  externalId?: string
) {
  try {
    const orderData = {
      recipient,
      items,
      external_id: externalId,
      confirm: false, // Set to false for draft orders, true to submit immediately
    }

    const response = await printfulClient.post('/orders', orderData)
    return response.data.result
  } catch (error: any) {
    console.error('Printful API Error (createOrder):', error.response?.data || error.message)
    throw new Error('Failed to create order in Printful')
  }
}

export async function confirmOrder(orderId: string) {
  try {
    const response = await printfulClient.post(`/orders/${orderId}/confirm`)
    return response.data.result
  } catch (error: any) {
    console.error('Printful API Error (confirmOrder):', error.response?.data || error.message)
    throw new Error('Failed to confirm order in Printful')
  }
}

export async function getOrder(orderId: string) {
  try {
    const response = await printfulClient.get(`/orders/${orderId}`)
    return response.data.result
  } catch (error: any) {
    console.error('Printful API Error (getOrder):', error.response?.data || error.message)
    throw new Error('Failed to fetch order from Printful')
  }
}

export async function cancelOrder(orderId: string) {
  try {
    const response = await printfulClient.delete(`/orders/${orderId}`)
    return response.data.result
  } catch (error: any) {
    console.error('Printful API Error (cancelOrder):', error.response?.data || error.message)
    throw new Error('Failed to cancel order in Printful')
  }
}

// Create mockup generator
export async function createMockupTask(variantId: number, imageUrl: string) {
  try {
    const response = await printfulClient.post('/mockup-generator/create-task', {
      variant_ids: [variantId],
      format: 'jpg',
      files: [
        {
          placement: 'default',
          image_url: imageUrl,
        },
      ],
    })
    return response.data.result
  } catch (error: any) {
    console.error('Printful API Error (createMockupTask):', error.response?.data || error.message)
    throw new Error('Failed to create mockup task')
  }
}

export async function getMockupTask(taskKey: string) {
  try {
    const response = await printfulClient.get(`/mockup-generator/task`, {
      params: { task_key: taskKey },
    })
    return response.data.result
  } catch (error: any) {
    console.error('Printful API Error (getMockupTask):', error.response?.data || error.message)
    throw new Error('Failed to fetch mockup task')
  }
}
