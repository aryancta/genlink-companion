export const APP_NAME = 'GenLink Companion'
export const APP_TAGLINE = 'Your senior-friendly AI tech coach for simple guidance, scam checks, and confidence'

export const COLORS = {
  primary: {
    50: '#eff6ff',
    100: '#dbeafe', 
    500: '#3b82f6',
    600: '#2563eb',
    700: '#1d4ed8',
    900: '#1e3a8a'
  },
  secondary: {
    50: '#f0fdfa',
    100: '#ccfbf1',
    500: '#14b8a6',
    600: '#0d9488',
    700: '#0f766e'
  },
  success: {
    50: '#f0fdf4',
    100: '#dcfce7',
    500: '#22c55e',
    600: '#16a34a'
  },
  warning: {
    50: '#fffbeb',
    100: '#fef3c7',
    500: '#f59e0b',
    600: '#d97706'
  },
  danger: {
    50: '#fef2f2',
    100: '#fee2e2',
    500: '#ef4444',
    600: '#dc2626'
  }
}

export const RISK_LEVELS = {
  safe: {
    label: 'Safe',
    color: 'bg-green-100 text-green-800 border-green-200',
    icon: '✓',
    description: 'This message appears to be legitimate'
  },
  caution: {
    label: 'Be Careful',
    color: 'bg-yellow-100 text-yellow-800 border-yellow-200', 
    icon: '⚠️',
    description: 'This message has some warning signs'
  },
  likely_scam: {
    label: 'Likely Scam',
    color: 'bg-red-100 text-red-800 border-red-200',
    icon: '🚨',
    description: 'This message shows strong signs of being a scam'
  }
} as const

export const CONFIDENCE_BADGES = {
  'getting-started': {
    label: 'Getting Started',
    color: 'bg-blue-100 text-blue-800',
    description: 'You\'re learning the basics!'
  },
  'tech-explorer': {
    label: 'Tech Explorer', 
    color: 'bg-purple-100 text-purple-800',
    description: 'You\'re building confidence with technology!'
  },
  'digital-detective': {
    label: 'Digital Detective',
    color: 'bg-green-100 text-green-800',
    description: 'You\'re great at spotting scams!'
  },
  'tech-savvy': {
    label: 'Tech Savvy',
    color: 'bg-indigo-100 text-indigo-800',
    description: 'You\'ve mastered the essentials!'
  }
} as const

export const NAVIGATION_ITEMS = [
  {
    id: 'dashboard',
    label: 'Home',
    href: '/app',
    icon: 'Home',
    description: 'Return to main dashboard'
  },
  {
    id: 'coach',
    label: 'How Do I...',
    href: '/app/coach',
    icon: 'MessageCircleQuestion',
    description: 'Get help with tech tasks'
  },
  {
    id: 'scam-check',
    label: 'Check Message',
    href: '/app/scam-check',
    icon: 'Shield',
    description: 'Check if a message is safe'
  },
  {
    id: 'practice',
    label: 'Practice',
    href: '/app/practice',
    icon: 'Play',
    description: 'Practice in a safe environment'
  },
  {
    id: 'quiz',
    label: 'Scam Quiz',
    href: '/app/quiz',
    icon: 'Brain',
    description: 'Test your scam detection skills'
  },
  {
    id: 'staff',
    label: 'Staff Helper',
    href: '/app/staff',
    icon: 'Users',
    description: 'Tools for volunteers and staff'
  },
  {
    id: 'settings',
    label: 'Settings',
    href: '/app/settings',
    icon: 'Settings',
    description: 'Adjust text size and preferences'
  }
]

export const FEATURE_HIGHLIGHTS = [
  {
    title: 'Learn',
    description: 'Get step-by-step help with everyday tech tasks',
    icon: 'GraduationCap',
    benefits: [
      'Plain English instructions',
      'Voice guidance available',
      'No technical jargon'
    ]
  },
  {
    title: 'Check',
    description: 'Analyze messages for scam warning signs',
    icon: 'ShieldCheck',
    benefits: [
      'Instant scam detection',
      'Clear safety advice',
      'Learn red flags to watch for'
    ]
  },
  {
    title: 'Practice',
    description: 'Build confidence in a safe environment',
    icon: 'Target',
    benefits: [
      'Risk-free practice scenarios',
      'Interactive learning',
      'Build digital confidence'
    ]
  }
]

export const ACCESSIBILITY_FEATURES = [
  'Large, clear text that\'s easy to read',
  'High contrast mode for better visibility', 
  'Voice input and audio responses',
  'Simple navigation with big buttons',
  'Reduced motion for sensitive users',
  'Keyboard navigation support'
]

export const SAFETY_PRINCIPLES = [
  'Never share personal information like passwords or Social Security numbers',
  'When in doubt, ask a family member or call the organization directly',
  'Real companies won\'t ask for gift cards or wire transfers',
  'Take your time - scammers use pressure tactics to rush you',
  'Trust your instincts - if something feels wrong, it probably is'
]