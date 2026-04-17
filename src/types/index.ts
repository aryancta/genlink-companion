export interface AccessibilitySettings {
  id: string
  textSize: 'sm' | 'md' | 'lg' | 'xl'
  highContrast: boolean
  reducedMotion: boolean
  voiceAutoplay: boolean
  createdAt: Date
  updatedAt: Date
}

export interface CoachTopic {
  id: string
  title: string
  prompt: string
  category: string
  exampleAnswer?: string
}

export interface CoachResponse {
  answer: string
  steps: string[]
  safetyNotes: string[]
  followUpQuestions?: string[]
}

export interface ScamAnalysis {
  id: string
  message: string
  sourceType: 'text' | 'email'
  riskLevel: 'safe' | 'caution' | 'likely_scam'
  score: number
  reasons: string[]
  highlightedPhrases: string[]
  recommendedActions: string[]
  explanation: string
  createdAt: Date
}

export interface ScamCheckResponse {
  riskLevel: 'safe' | 'caution' | 'likely_scam'
  score: number
  reasons: string[]
  highlightedPhrases: string[]
  recommendedActions: string[]
  explanation: string
}

export interface PracticeScenario {
  id: string
  title: string
  description: string
  difficulty: 'easy' | 'medium' | 'advanced'
  steps: string[]
  tips: string[]
}

export interface PracticeCompletion {
  id: string
  scenarioId: string
  completedSteps: number
  totalSteps: number
  confidenceBadge: string
  createdAt: Date
}

export interface QuizQuestion {
  id: string
  prompt: string
  options: string[]
  correctIndex: number
  explanation: string
  category: string
}

export interface QuizResult {
  score: number
  total: number
  summary: string
  missedConcepts: string[]
}

export interface VoiceState {
  isListening: boolean
  isSupported: boolean
  isSpeaking: boolean
  error?: string
}

export interface StaffShortcut {
  id: string
  title: string
  description: string
  topics: string[]
}