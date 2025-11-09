import { NextRequest, NextResponse } from 'next/server'
import { generateMugImage, moderatePrompt } from '@/lib/openai'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const generateImageSchema = z.object({
  prompt: z.string().min(3).max(1000),
  userId: z.string().optional(),
})

// Rate limiting map (in production, use Redis)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>()

function checkRateLimit(identifier: string): boolean {
  const now = Date.now()
  const limit = rateLimitMap.get(identifier)

  if (!limit || now > limit.resetAt) {
    rateLimitMap.set(identifier, {
      count: 1,
      resetAt: now + 60 * 60 * 1000, // 1 hour
    })
    return true
  }

  if (limit.count >= 10) {
    // Max 10 generations per hour
    return false
  }

  limit.count++
  return true
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { prompt, userId } = generateImageSchema.parse(body)

    // Rate limiting
    const identifier = userId || req.ip || 'anonymous'
    if (!checkRateLimit(identifier)) {
      return NextResponse.json(
        { error: 'Rate limit exceeded. Please try again later.' },
        { status: 429 }
      )
    }

    // Moderate the prompt
    const moderation = await moderatePrompt(prompt)
    if (!moderation.allowed) {
      return NextResponse.json(
        {
          error: 'Your prompt was flagged as inappropriate. Please try a different description.',
          reason: moderation.reason,
        },
        { status: 400 }
      )
    }

    // Generate the image
    const result = await generateMugImage(prompt)

    if (!result.success) {
      return NextResponse.json(
        { error: result.error || 'Failed to generate image' },
        { status: 500 }
      )
    }

    // Save the design to database
    const design = await prisma.design.create({
      data: {
        prompt,
        imageUrl: result.imageUrl!,
        userId: userId || null,
      },
    })

    return NextResponse.json({
      success: true,
      design: {
        id: design.id,
        imageUrl: design.imageUrl,
        prompt: design.prompt,
        revisedPrompt: result.revisedPrompt,
      },
    })
  } catch (error: any) {
    console.error('Generate Image Error:', error)

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid input', details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
