import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { quizQuestions } from '@/lib/seed-data'

export async function GET() {
  try {
    // Try to get from database first
    let questions
    try {
      const dbQuestions = await prisma.quizQuestion.findMany({
        select: {
          id: true,
          prompt: true,
          options: true,
          correctIndex: true,
          explanation: true,
          category: true
        }
      })

      // Parse JSON strings back to arrays
      questions = dbQuestions.map(question => ({
        ...question,
        options: JSON.parse(question.options)
      }))
    } catch (dbError) {
      console.warn('Database query failed, falling back to seed data:', dbError)
      // Fallback to seed data if database is not available
      questions = quizQuestions
    }

    return NextResponse.json({ questions })
  } catch (error) {
    console.error('Error fetching quiz questions:', error)
    return NextResponse.json(
      { error: 'Failed to fetch quiz questions' },
      { status: 500 }
    )
  }
}