import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { DEFAULT_ACCESSIBILITY_SETTINGS } from '@/lib/accessibility'
import { z } from 'zod'

const settingsSchema = z.object({
  textSize: z.enum(['sm', 'md', 'lg', 'xl']),
  highContrast: z.boolean(),
  reducedMotion: z.boolean(),
  voiceAutoplay: z.boolean()
})

export async function GET() {
  try {
    // Try to get the first (and typically only) settings record
    let settings
    try {
      settings = await prisma.accessibilitySettings.findFirst({
        select: {
          textSize: true,
          highContrast: true,
          reducedMotion: true,
          voiceAutoplay: true
        }
      })
    } catch (dbError) {
      console.warn('Database query failed, using defaults:', dbError)
      settings = null
    }

    // Return defaults if no settings found
    if (!settings) {
      return NextResponse.json(DEFAULT_ACCESSIBILITY_SETTINGS)
    }

    return NextResponse.json(settings)
  } catch (error) {
    console.error('Error fetching settings:', error)
    return NextResponse.json(
      DEFAULT_ACCESSIBILITY_SETTINGS,
      { status: 200 } // Still return defaults on error
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const settings = settingsSchema.parse(body)

    // Try to save to database
    try {
      // Delete existing settings and create new ones (simple approach for single-user app)
      await prisma.accessibilitySettings.deleteMany()
      await prisma.accessibilitySettings.create({
        data: settings
      })
    } catch (dbError) {
      console.warn('Failed to save settings to database:', dbError)
      // Don't fail the request - settings will work via localStorage
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error saving settings:', error)
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid settings data', details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Failed to save settings' },
      { status: 500 }
    )
  }
}