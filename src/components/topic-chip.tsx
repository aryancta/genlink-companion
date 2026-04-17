'use client'

import * as React from 'react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface TopicChipProps {
  title: string
  prompt: string
  onClick: (prompt: string) => void
  className?: string
}

export function TopicChip({ title, prompt, onClick, className }: TopicChipProps) {
  return (
    <Button
      variant="outline"
      onClick={() => onClick(prompt)}
      className={cn(
        'h-auto p-3 text-left whitespace-normal rounded-lg',
        'hover:bg-blue-50 hover:border-blue-300 hover:text-blue-700',
        'transition-all duration-200',
        className
      )}
    >
      <div className="flex flex-col items-start">
        <span className="font-medium text-sm">{title}</span>
        <span className="text-xs text-muted-foreground mt-1 line-clamp-2">
          {prompt}
        </span>
      </div>
    </Button>
  )
}