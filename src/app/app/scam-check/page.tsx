'use client'

import * as React from 'react'
import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { RiskBadge } from '@/components/risk-badge'
import { SpeakButton } from '@/components/voice-button'
import { 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  Copy,
  Trash2,
  Loader2,
  Eye,
  Info,
  Phone,
  Mail
} from 'lucide-react'
import { ScamCheckResponse } from '@/types'

export default function ScamCheckPage() {
  const [message, setMessage] = useState('')
  const [sourceType, setSourceType] = useState<'text' | 'email'>('text')
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState<ScamCheckResponse | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleAnalyze = async () => {
    if (!message.trim() || isAnalyzing) return

    setIsAnalyzing(true)
    setError(null)

    try {
      const res = await fetch('/api/scam-check', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: message.trim(),
          sourceType
        }),
      })

      if (!res.ok) {
        throw new Error('Failed to analyze message')
      }

      const data: ScamCheckResponse = await res.json()
      setResult(data)
    } catch (error) {
      console.error('Error analyzing message:', error)
      setError('Sorry, I couldn\'t analyze this message. Please try again.')
    } finally {
      setIsAnalyzing(false)
    }
  }

  const handleClear = () => {
    setMessage('')
    setResult(null)
    setError(null)
  }

  const handlePasteExample = (exampleMessage: string) => {
    setMessage(exampleMessage)
  }

  const exampleScams = [
    {
      type: 'Urgent Bank Text',
      message: 'URGENT: Your bank account will be closed in 2 hours! Click here to verify: bit.ly/urgent-bank'
    },
    {
      type: 'Fake Prize Email',
      message: 'Congratulations! You\'ve won $10,000! Send us your Social Security number to claim your prize!'
    },
    {
      type: 'Tech Support Scam',
      message: 'This is Microsoft. Your computer has been infected with viruses. Call us immediately at 1-800-SCAM-123 to fix it.'
    }
  ]

  const getHighlightedText = (text: string, phrases: string[]) => {
    if (!phrases.length) return text

    let highlightedText = text
    phrases.forEach(phrase => {
      const regex = new RegExp(`(${phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi')
      highlightedText = highlightedText.replace(regex, '<mark class="bg-red-200 px-1 rounded">$1</mark>')
    })
    
    return highlightedText
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Introduction Card */}
      <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-blue-200">
        <CardHeader>
          <CardTitle className="text-2xl flex items-center gap-2">
            <Shield className="h-6 w-6 text-blue-600" />
            Check if a message might be a scam
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-lg text-gray-700 mb-4">
            Paste any suspicious text message or email below, and I'll help you identify 
            potential scam warning signs and give you safety advice.
          </p>
          <div className="flex items-start gap-2 p-3 bg-blue-100 rounded-lg">
            <Info className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
            <p className="text-sm text-blue-800">
              <strong>Your privacy is protected:</strong> Messages are analyzed locally and not stored or shared.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Message Input */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2">
            <Eye className="h-5 w-5" />
            Paste the message to check
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Source Type Selection */}
          <div className="flex gap-2">
            <Button
              variant={sourceType === 'text' ? 'default' : 'outline'}
              onClick={() => setSourceType('text')}
              size="sm"
            >
              <Phone className="w-4 h-4 mr-2" />
              Text Message
            </Button>
            <Button
              variant={sourceType === 'email' ? 'default' : 'outline'}
              onClick={() => setSourceType('email')}
              size="sm"
            >
              <Mail className="w-4 h-4 mr-2" />
              Email
            </Button>
          </div>

          {/* Message Input */}
          <Textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={`Paste the ${sourceType === 'text' ? 'text message' : 'email'} here...`}
            className="min-h-[120px] text-base"
            disabled={isAnalyzing}
          />

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            <Button
              onClick={handleAnalyze}
              disabled={!message.trim() || isAnalyzing}
              size="lg"
              className="bg-blue-600 hover:bg-blue-700"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin mr-2" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Shield className="h-5 w-5 mr-2" />
                  Check for Scams
                </>
              )}
            </Button>
            
            {message && (
              <Button
                variant="outline"
                onClick={handleClear}
                disabled={isAnalyzing}
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Clear
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Error Display */}
      {error && (
        <Card className="border-red-200 bg-red-50">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-red-600" />
              <p className="text-red-800">{error}</p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Analysis Result */}
      {result && (
        <div className="space-y-4">
          {/* Risk Assessment */}
          <Card className="border-2">
            <CardHeader className="text-center">
              <CardTitle className="text-xl">Analysis Result</CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <RiskBadge 
                riskLevel={result.riskLevel}
                score={result.score}
              />
              
              <div className="flex justify-center">
                <SpeakButton
                  text={result.explanation}
                  variant="outline"
                >
                  Read Result Aloud
                </SpeakButton>
              </div>
            </CardContent>
          </Card>

          {/* Message with Highlights */}
          {result.highlightedPhrases.length > 0 && (
            <Card className="border-orange-200 bg-orange-50">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Eye className="h-5 w-5" />
                  Suspicious phrases highlighted
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div 
                  className="p-4 bg-white rounded border text-base leading-relaxed"
                  dangerouslySetInnerHTML={{ 
                    __html: getHighlightedText(message, result.highlightedPhrases) 
                  }}
                />
              </CardContent>
            </Card>
          )}

          {/* Warning Signs */}
          {result.reasons.length > 0 && (
            <Card className="border-red-200 bg-red-50">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2 text-red-800">
                  <AlertTriangle className="h-5 w-5" />
                  Warning Signs Found
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {result.reasons.map((reason, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="text-red-600 mt-1">⚠️</span>
                      <span className="text-red-800 font-medium">{reason}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}

          {/* Explanation */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">What this means</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 text-lg leading-relaxed">
                {result.explanation}
              </p>
            </CardContent>
          </Card>

          {/* Recommended Actions */}
          <Card className="border-green-200 bg-green-50">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2 text-green-800">
                <CheckCircle className="h-5 w-5" />
                What you should do
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="space-y-3">
                {result.recommendedActions.map((action, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="bg-green-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                      {index + 1}
                    </span>
                    <span className="text-green-800 font-medium">{action}</span>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>

          {/* Try Another Message Button */}
          <div className="text-center">
            <Button
              variant="outline"
              onClick={handleClear}
              size="lg"
            >
              Check Another Message
            </Button>
          </div>
        </div>
      )}

      {/* Example Scams */}
      {!result && (
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Try these examples</CardTitle>
            <p className="text-gray-600">Click to paste common scam examples and see how they're detected:</p>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {exampleScams.map((example, index) => (
                <div key={index} className="border rounded-lg p-4 hover:bg-gray-50">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900 mb-1">{example.type}</h4>
                      <p className="text-sm text-gray-600 line-clamp-2">{example.message}</p>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handlePasteExample(example.message)}
                    >
                      <Copy className="h-4 w-4 mr-1" />
                      Try This
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Safety Reminder */}
      {!result && (
        <Card className="bg-gray-50">
          <CardContent className="p-6 text-center">
            <p className="text-gray-600">
              <strong>Remember:</strong> When in doubt, don't respond to suspicious messages. 
              It's always better to verify by calling the organization directly using a number 
              you find yourself, not one provided in the message.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}