'use client'

import * as React from 'react'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

interface RiskBadgeProps {
  riskLevel: 'safe' | 'caution' | 'likely_scam'
  score?: number
  className?: string
}

export function RiskBadge({ riskLevel, score, className }: RiskBadgeProps) {
  const riskConfig = {
    safe: {
      label: 'Looks Safe',
      icon: '✅',
      className: 'bg-green-100 text-green-800 border-green-200 hover:bg-green-100',
      description: 'This message appears to be legitimate'
    },
    caution: {
      label: 'Be Careful',
      icon: '⚠️',
      className: 'bg-yellow-100 text-yellow-800 border-yellow-200 hover:bg-yellow-100',
      description: 'This message has some warning signs'
    },
    likely_scam: {
      label: 'Likely Scam',
      icon: '🚨',
      className: 'bg-red-100 text-red-800 border-red-200 hover:bg-red-100',
      description: 'This message shows strong signs of being a scam'
    }
  }

  const config = riskConfig[riskLevel]

  return (
    <div className={cn('flex flex-col items-center gap-2', className)}>
      <Badge 
        variant="outline" 
        className={cn(
          'px-4 py-2 text-lg font-semibold border-2',
          config.className
        )}
      >
        <span className="mr-2">{config.icon}</span>
        {config.label}
      </Badge>
      
      <p className="text-sm text-gray-600 text-center">
        {config.description}
      </p>
      
      {score !== undefined && (
        <p className="text-xs text-gray-500">
          Risk Score: {score}/100
        </p>
      )}
    </div>
  )
}