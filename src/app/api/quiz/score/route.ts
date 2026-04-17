import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { quizQuestions } from '@/lib/seed-data'
import { z } from 'zod'

const scoreRequestSchema = z.object({
  answers: z.array(z.object({
    questionId: z.string(),
    selectedIndex: z.number()
  }))
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { answers } = scoreRequestSchema.parse(body)

    // Get questions to check answers
    let questions
    try {
      const dbQuestions = await prisma.quizQuestion.findMany({
        select: {
          id: true,
          correctIndex: true,
          category: true,
          explanation: true
        }
      })
      questions = dbQuestions
    } catch (dbError) {
      console.warn('Database query failed, falling back to seed data:', dbError)
      questions = quizQuestions
    }

    // Calculate score
    let correctCount = 0
    const missedConcepts: string[] = []

    answers.forEach(answer => {
      const question = questions.find(q => q.id === answer.questionId)
      if (question) {
        if (question.correctIndex === answer.selectedIndex) {
          correctCount++
        } else {
          // Track missed concepts by category
          if (!missedConcepts.includes(question.category)) {
            missedConcepts.push(question.category)
          }
        }
      }
    })

    const score = correctCount
    const total = answers.length
    const percentage = total > 0 ? Math.round((score / total) * 100) : 0

    // Generate summary message
    let summary = ''
    if (percentage >= 90) {
      summary = 'Excellent! You\'re great at spotting scams. Keep up the good work!'
    } else if (percentage >= 75) {
      summary = 'Good job! You\'re doing well at identifying scams. A little more practice and you\'ll be an expert.'
    } else if (percentage >= 50) {
      summary = 'You\'re learning! With a bit more practice, you\'ll get better at spotting scams.'
    } else {
      summary = 'Keep practicing! Everyone learns at their own pace. The more you practice, the better you\'ll get.'
    }

    return NextResponse.json({
      score,
      total,
      summary,
      missedConcepts
    })
  } catch (error) {
    console.error('Error scoring quiz:', error)
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid request data', details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Failed to score quiz' },
      { status: 500 }
    )
  }
}