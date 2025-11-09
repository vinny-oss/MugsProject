// Application constants

export const MUG_SIZES = {
  OZ_11: {
    label: '11oz',
    price: 14.99,
    printfulVariantId: 19, // Printful 11oz white mug variant ID
  },
  OZ_15: {
    label: '15oz',
    price: 17.99,
    printfulVariantId: 20, // Printful 15oz white mug variant ID
  },
} as const

export const MUG_COLORS = {
  white: {
    label: 'White',
    hex: '#FFFFFF',
  },
  black: {
    label: 'Black',
    hex: '#000000',
  },
} as const

export const ORDER_STATUS_LABELS = {
  PENDING: 'Pending',
  PROCESSING: 'Processing',
  SHIPPED: 'Shipped',
  DELIVERED: 'Delivered',
  CANCELLED: 'Cancelled',
  FAILED: 'Failed',
} as const

export const PAYMENT_STATUS_LABELS = {
  PENDING: 'Pending',
  PAID: 'Paid',
  FAILED: 'Failed',
  REFUNDED: 'Refunded',
} as const

export const RATE_LIMITS = {
  IMAGE_GENERATION_PER_HOUR: 10,
  IMAGE_GENERATION_PER_DAY: 50,
} as const

export const IMAGE_GENERATION = {
  MAX_PROMPT_LENGTH: 1000,
  MIN_PROMPT_LENGTH: 3,
  DEFAULT_SIZE: '1024x1024',
  DEFAULT_QUALITY: 'standard',
  MODEL: 'dall-e-3',
} as const

export const SHIPPING_COUNTRIES = [
  { code: 'US', name: 'United States' },
  { code: 'CA', name: 'Canada' },
  { code: 'GB', name: 'United Kingdom' },
  { code: 'AU', name: 'Australia' },
  // Add more countries as needed
] as const

export const DEFAULT_DESIGN_SETTINGS = {
  imageScale: 1.0,
  imageX: 0,
  imageY: 0,
  mugSize: 'OZ_11' as const,
  mugColor: 'white',
} as const
