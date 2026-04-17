'use client'

import * as React from 'react'
import { Button } from '@/components/ui/button'
import { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface LargeButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: LucideIcon
  description?: string
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'md' | 'lg' | 'xl'
}

const LargeButton = React.forwardRef<HTMLButtonElement, LargeButtonProps>(
  ({ className, icon: Icon, children, description, variant = 'primary', size = 'lg', ...props }, ref) => {
    const sizeClasses = {
      md: 'px-6 py-4 text-base min-h-[60px]',
      lg: 'px-8 py-6 text-lg min-h-[80px]', 
      xl: 'px-10 py-8 text-xl min-h-[100px]'
    }

    return (
      <Button
        ref={ref}
        variant={variant === 'primary' ? 'default' : variant}
        className={cn(
          'flex flex-col items-center justify-center gap-2 rounded-xl font-semibold',
          'transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]',
          'focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2',
          'shadow-sm hover:shadow-md',
          sizeClasses[size],
          className
        )}
        {...props}
      >
        {Icon && <Icon className="w-6 h-6 mb-1" />}
        <span className="font-semibold">{children}</span>
        {description && (
          <span className="text-sm opacity-80 font-normal mt-1">{description}</span>
        )}
      </Button>
    )
  }
)
LargeButton.displayName = 'LargeButton'

export { LargeButton }