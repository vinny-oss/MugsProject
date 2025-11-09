// Utility functions

/**
 * Format price to currency string
 */
export function formatPrice(amount: number, currency: string = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(amount)
}

/**
 * Format date to readable string
 */
export function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(d)
}

/**
 * Truncate text with ellipsis
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength) + '...'
}

/**
 * Generate a unique session ID for anonymous users
 */
export function generateSessionId(): string {
  return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}

/**
 * Validate email address
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * Calculate order total
 */
export function calculateOrderTotal(
  subtotal: number,
  shipping: number,
  tax: number = 0
): number {
  return subtotal + shipping + tax
}

/**
 * Get mug size label
 */
export function getMugSizeLabel(size: 'OZ_11' | 'OZ_15'): string {
  return size === 'OZ_11' ? '11oz' : '15oz'
}

/**
 * Convert mug size to Printful variant ID
 */
export function getMugPrintfulVariantId(
  size: 'OZ_11' | 'OZ_15',
  color: string = 'white'
): number {
  // In production, this would come from a database mapping
  // For now, using hardcoded Printful variant IDs
  if (size === 'OZ_11') {
    return color === 'white' ? 19 : 20
  } else {
    return color === 'white' ? 21 : 22
  }
}

/**
 * Validate prompt for AI generation
 */
export function validatePrompt(prompt: string): {
  valid: boolean
  error?: string
} {
  if (!prompt || prompt.trim().length === 0) {
    return { valid: false, error: 'Prompt cannot be empty' }
  }

  if (prompt.length < 3) {
    return { valid: false, error: 'Prompt must be at least 3 characters' }
  }

  if (prompt.length > 1000) {
    return { valid: false, error: 'Prompt must be less than 1000 characters' }
  }

  return { valid: true }
}

/**
 * Sleep utility for delays
 */
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

/**
 * Retry a function with exponential backoff
 */
export async function retry<T>(
  fn: () => Promise<T>,
  maxRetries: number = 3,
  delay: number = 1000
): Promise<T> {
  let lastError: Error

  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn()
    } catch (error: any) {
      lastError = error
      if (i < maxRetries - 1) {
        await sleep(delay * Math.pow(2, i))
      }
    }
  }

  throw lastError!
}

/**
 * Safe JSON parse
 */
export function safeJsonParse<T>(json: string, fallback: T): T {
  try {
    return JSON.parse(json)
  } catch {
    return fallback
  }
}

/**
 * Get error message from unknown error
 */
export function getErrorMessage(error: unknown): string {
  if (error instanceof Error) return error.message
  if (typeof error === 'string') return error
  return 'An unknown error occurred'
}

/**
 * Class name merger utility (like clsx)
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ')
}
