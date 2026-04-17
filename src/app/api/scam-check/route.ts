import { NextRequest, NextResponse } from 'next/server'
import { analyzeMessage } from '@/lib/scam-detector'
import { prisma } from '@/lib/db'
import { z } from 'zod'

const scamCheckRequestSchema = z.object({
  message: z.string().min(1, 'Message is required'),
  sourceType: z.enum(['text', 'email']).optional().default('text')
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { message, sourceType } = scamCheckRequestSchema.parse(body)

    // Analyze the message using our scam detection logic
    const analysis = analyzeMessage(message, sourceType)

    // Try to save to database (but don't fail if database is unavailable)
    try {
      await prisma.scamAnalysis.create({
        data: {
          message,
          sourceType,
          riskLevel: analysis.riskLevel,
          score: analysis.score,
          reasons: JSON.stringify(analysis.indicators.map(i => i.description)),
          highlightedPhrases: JSON.stringify(analysis.highlightedPhrases),
          recommendedActions: JSON.stringify(analysis.recommendedActions),
          explanation: analysis.explanation
        }
      })
    } catch (dbError) {
      console.warn('Failed to save scam analysis to database:', dbError)
      // Continue without failing - analysis still works without database
    }

    // Return the analysis result
    const response = {
      riskLevel: analysis.riskLevel,
      score: analysis.score,
      reasons: analysis.indicators.map(indicator => indicator.description),
      highlightedPhrases: analysis.highlightedPhrases,
      recommendedActions: analysis.recommendedActions,
      explanation: analysis.explanation
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error analyzing message:', error)
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid request data', details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Failed to analyze message' },
      { status: 500 }
    )
  }
}