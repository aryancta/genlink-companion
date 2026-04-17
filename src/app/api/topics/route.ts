import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { coachTopics } from '@/lib/seed-data'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')

    // Try to get from database first
    let topics
    try {
      const whereClause = category ? { category } : {}
      topics = await prisma.coachTopic.findMany({
        where: whereClause,
        select: {
          id: true,
          title: true,
          prompt: true,
          category: true
        }
      })
    } catch (dbError) {
      console.warn('Database query failed, falling back to seed data:', dbError)
      // Fallback to seed data if database is not available
      topics = coachTopics
        .filter(topic => !category || topic.category === category)
        .map(({ exampleAnswer, ...topic }) => topic)
    }

    return NextResponse.json({ topics })
  } catch (error) {
    console.error('Error fetching topics:', error)
    return NextResponse.json(
      { error: 'Failed to fetch topics' },
      { status: 500 }
    )
  }
}