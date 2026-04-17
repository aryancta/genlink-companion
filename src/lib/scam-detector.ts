export interface ScamIndicator {
  type: string
  severity: 'low' | 'medium' | 'high'
  description: string
  phrases?: string[]
}

export interface ScamAnalysisResult {
  riskLevel: 'safe' | 'caution' | 'likely_scam'
  score: number
  indicators: ScamIndicator[]
  highlightedPhrases: string[]
  explanation: string
  recommendedActions: string[]
}

const URGENCY_PHRASES = [
  'urgent', 'immediately', 'act now', 'expires today', 'limited time',
  'last chance', 'hurry', 'expires soon', 'within 24 hours', 'right away',
  'before midnight', 'time sensitive', 'don\'t delay', 'act fast'
]

const IMPERSONATION_PHRASES = [
  'i am calling from', 'this is your bank', 'microsoft support', 'apple support',
  'your grandson', 'your granddaughter', 'family emergency', 'in trouble',
  'government agency', 'irs', 'social security', 'medicare', 'police'
]

const MONEY_REQUEST_PHRASES = [
  'gift card', 'itunes card', 'google play card', 'amazon card', 'walmart card',
  'wire transfer', 'western union', 'moneygram', 'cryptocurrency', 'bitcoin',
  'send money', 'pay immediately', 'processing fee', 'verification fee'
]

const PERSONAL_INFO_PHRASES = [
  'social security number', 'ssn', 'credit card number', 'bank account',
  'routing number', 'pin number', 'password', 'date of birth', 'mother\'s maiden name',
  'verify your identity', 'confirm your information', 'update your account'
]

const SUSPICIOUS_LINKS = [
  'bit.ly', 'tinyurl', 'goo.gl', 'shortened url', 'click here now',
  'verify account', 'update payment', 'confirm identity'
]

const PRIZE_SCAM_PHRASES = [
  'you\'ve won', 'congratulations', 'lottery winner', 'sweepstakes', 
  'inheritance', 'million dollars', 'claim your prize', 'selected winner'
]

export function analyzeMessage(message: string, sourceType: 'text' | 'email' = 'text'): ScamAnalysisResult {
  const lowerMessage = message.toLowerCase()
  const indicators: ScamIndicator[] = []
  const highlightedPhrases: string[] = []
  
  // Check for urgency
  const urgencyMatches = URGENCY_PHRASES.filter(phrase => lowerMessage.includes(phrase))
  if (urgencyMatches.length > 0) {
    indicators.push({
      type: 'urgency',
      severity: urgencyMatches.length > 2 ? 'high' : 'medium',
      description: 'Creates false urgency to pressure quick action',
      phrases: urgencyMatches
    })
    highlightedPhrases.push(...urgencyMatches)
  }

  // Check for impersonation
  const impersonationMatches = IMPERSONATION_PHRASES.filter(phrase => lowerMessage.includes(phrase))
  if (impersonationMatches.length > 0) {
    indicators.push({
      type: 'impersonation',
      severity: 'high',
      description: 'Claims to be someone you know or a trusted organization',
      phrases: impersonationMatches
    })
    highlightedPhrases.push(...impersonationMatches)
  }

  // Check for money requests
  const moneyMatches = MONEY_REQUEST_PHRASES.filter(phrase => lowerMessage.includes(phrase))
  if (moneyMatches.length > 0) {
    indicators.push({
      type: 'money_request',
      severity: 'high',
      description: 'Asks for money, gift cards, or wire transfers',
      phrases: moneyMatches
    })
    highlightedPhrases.push(...moneyMatches)
  }

  // Check for personal information requests
  const personalInfoMatches = PERSONAL_INFO_PHRASES.filter(phrase => lowerMessage.includes(phrase))
  if (personalInfoMatches.length > 0) {
    indicators.push({
      type: 'personal_info',
      severity: 'high',
      description: 'Asks for sensitive personal information',
      phrases: personalInfoMatches
    })
    highlightedPhrases.push(...personalInfoMatches)
  }

  // Check for suspicious links
  const linkMatches = SUSPICIOUS_LINKS.filter(phrase => lowerMessage.includes(phrase))
  if (linkMatches.length > 0 || lowerMessage.includes('http')) {
    indicators.push({
      type: 'suspicious_links',
      severity: 'medium',
      description: 'Contains links that could be dangerous',
      phrases: linkMatches
    })
    highlightedPhrases.push(...linkMatches)
  }

  // Check for prize scams
  const prizeMatches = PRIZE_SCAM_PHRASES.filter(phrase => lowerMessage.includes(phrase))
  if (prizeMatches.length > 0) {
    indicators.push({
      type: 'fake_prize',
      severity: 'high',
      description: 'Claims you\'ve won something you didn\'t enter',
      phrases: prizeMatches
    })
    highlightedPhrases.push(...prizeMatches)
  }

  // Calculate risk score
  const score = calculateRiskScore(indicators)
  const riskLevel = getRiskLevel(score)
  
  return {
    riskLevel,
    score,
    indicators,
    highlightedPhrases,
    explanation: generateExplanation(riskLevel, indicators),
    recommendedActions: getRecommendedActions(riskLevel, indicators)
  }
}

function calculateRiskScore(indicators: ScamIndicator[]): number {
  let score = 0
  
  indicators.forEach(indicator => {
    switch (indicator.severity) {
      case 'high':
        score += 30
        break
      case 'medium':
        score += 20
        break
      case 'low':
        score += 10
        break
    }
  })

  return Math.min(score, 100)
}

function getRiskLevel(score: number): 'safe' | 'caution' | 'likely_scam' {
  if (score >= 50) return 'likely_scam'
  if (score >= 20) return 'caution'
  return 'safe'
}

function generateExplanation(riskLevel: string, indicators: ScamIndicator[]): string {
  if (riskLevel === 'safe') {
    return 'This message appears to be safe. I didn\'t find any common scam warning signs.'
  }

  if (riskLevel === 'caution') {
    return 'This message has some warning signs that could indicate a scam. Be careful and think twice before taking any action.'
  }

  const problems = indicators.map(i => i.description.toLowerCase()).join(', ')
  return `This message shows strong signs of being a scam. It ${problems}. Do not respond or click any links.`
}

function getRecommendedActions(riskLevel: string, indicators: ScamIndicator[]): string[] {
  const actions = []

  if (riskLevel === 'safe') {
    return ['This message appears safe, but always stay cautious with personal information']
  }

  if (riskLevel === 'caution') {
    actions.push('Think carefully before responding')
    actions.push('Verify with the sender through a different method')
    actions.push('Don\'t click any links until you\'re sure it\'s safe')
  }

  if (riskLevel === 'likely_scam') {
    actions.push('Delete this message immediately')
    actions.push('Do not respond or click any links')
    actions.push('Block the sender if possible')
    actions.push('Report the scam to authorities if needed')
  }

  // Add specific actions based on indicators
  if (indicators.some(i => i.type === 'money_request')) {
    actions.push('Never send money or gift cards to unknown people')
  }

  if (indicators.some(i => i.type === 'personal_info')) {
    actions.push('Never share personal information through messages')
  }

  if (indicators.some(i => i.type === 'impersonation')) {
    actions.push('Call the real organization directly to verify')
  }

  return actions
}