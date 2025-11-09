import OpenAI from 'openai'

if (!process.env.OPENAI_API_KEY) {
  throw new Error('Missing OPENAI_API_KEY environment variable')
}

export const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function generateMugImage(prompt: string) {
  try {
    // Enhanced prompt for mug-suitable designs
    const enhancedPrompt = `Create a design suitable for a coffee mug print: ${prompt}. The design should be visually appealing, high contrast, and work well on a cylindrical surface. Avoid text unless specifically requested.`

    const response = await openai.images.generate({
      model: 'dall-e-3',
      prompt: enhancedPrompt,
      n: 1,
      size: '1024x1024',
      quality: 'standard',
      response_format: 'url',
    })

    return {
      success: true,
      imageUrl: response.data[0].url,
      revisedPrompt: response.data[0].revised_prompt,
    }
  } catch (error: any) {
    console.error('OpenAI API Error:', error)
    return {
      success: false,
      error: error.message || 'Failed to generate image',
    }
  }
}

export async function moderatePrompt(prompt: string) {
  try {
    const moderation = await openai.moderations.create({
      input: prompt,
    })

    const results = moderation.results[0]

    if (results.flagged) {
      return {
        allowed: false,
        reason: 'Prompt contains inappropriate content',
        categories: Object.entries(results.categories)
          .filter(([_, flagged]) => flagged)
          .map(([category]) => category),
      }
    }

    return { allowed: true }
  } catch (error: any) {
    console.error('Moderation Error:', error)
    return {
      allowed: false,
      reason: 'Unable to verify prompt safety',
    }
  }
}
