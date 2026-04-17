'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'

interface ProgressBarProps {
  current: number
  total: number
  className?: string
  showNumbers?: boolean
  size?: 'sm' | 'md' | 'lg'
}

export function ProgressBar({ 
  current, 
  total, 
  className, 
  showNumbers = true,
  size = 'md'
}: ProgressBarProps) {
  const percentage = total > 0 ? Math.round((current / total) * 100) : 0

  const sizeClasses = {
    sm: 'h-2',
    md: 'h-3',
    lg: 'h-4'
  }

  return (
    <div className={cn('w-full', className)}>
      {showNumbers && (
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-600">
            Progress: {current} of {total}
          </span>
          <span className="text-sm font-medium text-gray-600">
            {percentage}%
          </span>
        </div>
      )}
      
      <div className={cn(
        'w-full bg-gray-200 rounded-full overflow-hidden',
        sizeClasses[size]
      )}>
        <div
          className="h-full bg-blue-600 transition-all duration-300 ease-out rounded-full"
          style={{ width: `${percentage}%` }}
          role="progressbar"
          aria-valuenow={current}
          aria-valuemin={0}
          aria-valuemax={total}
          aria-label={`Progress: ${current} of ${total} completed`}
        />
      </div>
      
      {!showNumbers && (
        <div className="text-center mt-2">
          <span className="text-xs text-gray-500">
            {percentage}% complete
          </span>
        </div>
      )}
    </div>
  )
}