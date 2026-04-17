'use client'

import * as React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { SpeakButton } from '@/components/voice-button'
import { cn } from '@/lib/utils'

interface StepCardProps {
  step: string
  number: number
  className?: string
}

export function StepCard({ step, number, className }: StepCardProps) {
  return (
    <Card className={cn('card-hover', className)}>
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
            {number}
          </div>
          <div className="flex-1">
            <p className="text-lg leading-relaxed">{step}</p>
          </div>
          <div className="flex-shrink-0">
            <SpeakButton
              text={`Step ${number}: ${step}`}
              size="sm"
              variant="ghost"
            >
              <span className="sr-only">Read step {number}</span>
              🔊
            </SpeakButton>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

interface StepListProps {
  steps: string[]
  className?: string
}

export function StepList({ steps, className }: StepListProps) {
  const allStepsText = steps.map((step, index) => `Step ${index + 1}: ${step}`).join('. ')

  return (
    <div className={cn('space-y-3', className)}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-semibold text-gray-900">Step-by-Step Instructions</h3>
        <SpeakButton
          text={allStepsText}
          variant="outline"
        >
          Read All Steps
        </SpeakButton>
      </div>
      
      {steps.map((step, index) => (
        <StepCard
          key={index}
          step={step}
          number={index + 1}
        />
      ))}
    </div>
  )
}