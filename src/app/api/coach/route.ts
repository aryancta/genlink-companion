import { NextRequest, NextResponse } from 'next/server'
import { generateCoachResponse } from '@/lib/coach-engine'
import { z } from 'zod'

const coachRequestSchema = z.object({
  question: z.string().min(1, 'Question is required'),
  simplify: z.boolean().optional().default(false),
  voice: z.boolean().optional().default(false),
  context: z.string().optional()
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { question, simplify, voice, context } = coachRequestSchema.parse(body)

    // Generate response using our coach engine
    const response = generateCoachResponse(question, simplify)

    // Add context-specific modifications if needed
    if (context === 'practice') {
      response.safetyNotes.push('Remember: this is just practice in a safe environment')
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error generating coach response:', error)
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid request data', details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Failed to generate response' },
      { status: 500 }
    )
  }
}