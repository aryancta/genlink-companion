import { AccessibilitySettings } from '@/types'

export const DEFAULT_ACCESSIBILITY_SETTINGS: Omit<AccessibilitySettings, 'id' | 'createdAt' | 'updatedAt'> = {
  textSize: 'md',
  highContrast: false,
  reducedMotion: false,
  voiceAutoplay: false
}

export function getTextSizeClasses(size: AccessibilitySettings['textSize']): string {
  switch (size) {
    case 'sm':
      return 'text-sm'
    case 'md':
      return 'text-base'
    case 'lg':
      return 'text-lg'
    case 'xl':
      return 'text-xl'
    default:
      return 'text-base'
  }
}

export function getHeadingClasses(size: AccessibilitySettings['textSize'], level: 1 | 2 | 3 | 4 = 1): string {
  const baseClasses = {
    1: 'text-4xl font-bold',
    2: 'text-3xl font-semibold', 
    3: 'text-2xl font-semibold',
    4: 'text-xl font-medium'
  }

  if (size === 'xl') {
    return {
      1: 'text-6xl font-bold',
      2: 'text-5xl font-semibold',
      3: 'text-4xl font-semibold', 
      4: 'text-3xl font-medium'
    }[level]
  }

  if (size === 'lg') {
    return {
      1: 'text-5xl font-bold',
      2: 'text-4xl font-semibold',
      3: 'text-3xl font-semibold',
      4: 'text-2xl font-medium'
    }[level]
  }

  return baseClasses[level]
}

export function getButtonClasses(size: AccessibilitySettings['textSize'], variant: 'primary' | 'secondary' | 'ghost' = 'primary'): string {
  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
    xl: 'px-10 py-6 text-xl'
  }

  const variantClasses = {
    primary: 'bg-blue-600 hover:bg-blue-700 text-white',
    secondary: 'bg-gray-200 hover:bg-gray-300 text-gray-900',
    ghost: 'bg-transparent hover:bg-gray-100 text-gray-900'
  }

  return `${sizeClasses[size]} ${variantClasses[variant]} rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2`
}

export function getContainerClasses(settings: Omit<AccessibilitySettings, 'id' | 'createdAt' | 'updatedAt'>): string {
  const baseClasses = 'min-h-screen'
  
  if (settings.highContrast) {
    return `${baseClasses} bg-black text-white`
  }
  
  return `${baseClasses} bg-gray-50 text-gray-900`
}

export function getCardClasses(settings: Omit<AccessibilitySettings, 'id' | 'createdAt' | 'updatedAt'>): string {
  const baseClasses = 'rounded-lg shadow-sm border'
  
  if (settings.highContrast) {
    return `${baseClasses} bg-gray-900 border-gray-700 text-white`
  }
  
  return `${baseClasses} bg-white border-gray-200 text-gray-900`
}

export function getMotionClasses(settings: Omit<AccessibilitySettings, 'id' | 'createdAt' | 'updatedAt'>): string {
  if (settings.reducedMotion) {
    return 'transition-none'
  }
  
  return 'transition-all duration-200 ease-in-out'
}

export function applyAccessibilitySettings(settings: Omit<AccessibilitySettings, 'id' | 'createdAt' | 'updatedAt'>): void {
  if (typeof document === 'undefined') return

  const root = document.documentElement

  // Apply text size
  root.style.setProperty('--font-size-base', getFontSizeValue(settings.textSize))
  
  // Apply high contrast
  if (settings.highContrast) {
    root.classList.add('high-contrast')
  } else {
    root.classList.remove('high-contrast')
  }
  
  // Apply reduced motion
  if (settings.reducedMotion) {
    root.style.setProperty('--animation-duration', '0s')
    root.style.setProperty('--transition-duration', '0s')
    root.classList.add('reduce-motion')
  } else {
    root.style.removeProperty('--animation-duration')
    root.style.removeProperty('--transition-duration')
    root.classList.remove('reduce-motion')
  }
}

function getFontSizeValue(size: AccessibilitySettings['textSize']): string {
  switch (size) {
    case 'sm':
      return '14px'
    case 'md':
      return '16px'
    case 'lg':
      return '18px'
    case 'xl':
      return '20px'
    default:
      return '16px'
  }
}

export function getAccessibilityAnnouncement(action: string): string {
  const announcements: Record<string, string> = {
    'text-size-increased': 'Text size increased',
    'text-size-decreased': 'Text size decreased', 
    'high-contrast-enabled': 'High contrast mode enabled',
    'high-contrast-disabled': 'High contrast mode disabled',
    'reduced-motion-enabled': 'Reduced motion enabled',
    'reduced-motion-disabled': 'Reduced motion disabled',
    'voice-started': 'Voice input started, please speak now',
    'voice-stopped': 'Voice input stopped',
    'speaking-started': 'Reading text aloud',
    'speaking-stopped': 'Finished reading'
  }
  
  return announcements[action] || action
}

export function announceToScreenReader(message: string): void {
  if (typeof document === 'undefined') return
  
  const announcement = document.createElement('div')
  announcement.setAttribute('aria-live', 'polite')
  announcement.setAttribute('aria-atomic', 'true')
  announcement.className = 'sr-only'
  announcement.textContent = message
  
  document.body.appendChild(announcement)
  
  setTimeout(() => {
    document.body.removeChild(announcement)
  }, 1000)
}