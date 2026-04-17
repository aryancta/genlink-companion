import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { practiceScenarios } from '@/lib/seed-data'

export async function GET() {
  try {
    // Try to get from database first
    let scenarios
    try {
      const dbScenarios = await prisma.practiceScenario.findMany({
        select: {
          id: true,
          title: true,
          description: true,
          difficulty: true,
          steps: true,
          tips: true
        }
      })

      // Parse JSON strings back to arrays
      scenarios = dbScenarios.map(scenario => ({
        ...scenario,
        steps: JSON.parse(scenario.steps),
        tips: JSON.parse(scenario.tips)
      }))
    } catch (dbError) {
      console.warn('Database query failed, falling back to seed data:', dbError)
      // Fallback to seed data if database is not available
      scenarios = practiceScenarios
    }

    return NextResponse.json({ scenarios })
  } catch (error) {
    console.error('Error fetching practice scenarios:', error)
    return NextResponse.json(
      { error: 'Failed to fetch practice scenarios' },
      { status: 500 }
    )
  }
}