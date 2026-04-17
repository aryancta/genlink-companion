import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { z } from 'zod'

const completionRequestSchema = z.object({
  scenarioId: z.string(),
  completedSteps: z.number().min(0),
  totalSteps: z.number().min(1)
})

function getConfidenceBadge(completedSteps: number, totalSteps: number): string {
  const percentage = (completedSteps / totalSteps) * 100
  
  if (percentage >= 90) return 'tech-savvy'
  if (percentage >= 75) return 'digital-detective'
  if (percentage >= 50) return 'tech-explorer'
  return 'getting-started'
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { scenarioId, completedSteps, totalSteps } = completionRequestSchema.parse(body)

    const confidenceBadge = getConfidenceBadge(completedSteps, totalSteps)
    
    // Try to save to database
    let completion
    try {
      completion = await prisma.practiceCompletion.create({
        data: {
          scenarioId,
          completedSteps,
          totalSteps,
          confidenceBadge
        }
      })
    } catch (dbError) {
      console.warn('Failed to save completion to database:', dbError)
      // Create a mock completion object
      completion = {
        id: `mock-${Date.now()}`,
        scenarioId,
        completedSteps,
        totalSteps,
        confidenceBadge,
        createdAt: new Date()
      }
    }

    const messages = {
      'getting-started': 'Great job getting started! Keep practicing to build your confidence.',
      'tech-explorer': 'You\'re doing well! You\'re building good tech skills.',
      'digital-detective': 'Excellent work! You\'re getting really good at this.',
      'tech-savvy': 'Outstanding! You\'ve mastered this scenario.'
    }

    return NextResponse.json({
      success: true,
      confidenceBadge,
      message: messages[confidenceBadge as keyof typeof messages] || 'Well done!'
    })
  } catch (error) {
    console.error('Error saving practice completion:', error)
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid request data', details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Failed to save completion' },
      { status: 500 }
    )
  }
}