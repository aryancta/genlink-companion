'use client'

import * as React from 'react'
import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { VoiceButton } from '@/components/voice-button'
import { TopicChip } from '@/components/topic-chip'
import { StepList } from '@/components/step-card'
import { SpeakButton } from '@/components/voice-button'
import { 
  Send, 
  Lightbulb, 
  HelpCircle,
  Loader2,
  ArrowRight,
  Shield,
  AlertCircle
} from 'lucide-react'
import { CoachResponse, CoachTopic } from '@/types'

export default function CoachPage() {
  const [question, setQuestion] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [response, setResponse] = useState<CoachResponse | null>(null)
  const [topics, setTopics] = useState<CoachTopic[]>([])
  const [simplifyMode, setSimplifyMode] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Load preset topics
  useEffect(() => {
    const loadTopics = async () => {
      try {
        const res = await fetch('/api/topics')
        const data = await res.json()
        setTopics(data.topics || [])
      } catch (error) {
        console.error('Failed to load topics:', error)
      }
    }
    loadTopics()
  }, [])

  const handleSubmit = async (questionText: string) => {
    if (!questionText.trim() || isLoading) return

    setIsLoading(true)
    setError(null)

    try {
      const res = await fetch('/api/coach', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          question: questionText,
          simplify: simplifyMode,
          voice: true
        }),
      })

      if (!res.ok) {
        throw new Error('Failed to get response')
      }

      const data: CoachResponse = await res.json()
      setResponse(data)
    } catch (error) {
      console.error('Error getting coach response:', error)
      setError('Sorry, I couldn\'t understand your question. Please try again or choose from the suggestions below.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleTopicClick = (prompt: string) => {
    setQuestion(prompt)
    handleSubmit(prompt)
  }

  const handleVoiceTranscript = (transcript: string) => {
    setQuestion(transcript)
    handleSubmit(transcript)
  }

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    handleSubmit(question)
  }

  const handleTryAgain = () => {
    setResponse(null)
    setError(null)
    setQuestion('')
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Introduction Card */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
        <CardHeader>
          <CardTitle className="text-2xl flex items-center gap-2">
            <Lightbulb className="h-6 w-6 text-blue-600" />
            Ask me anything about technology
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-lg text-gray-700 mb-4">
            I can help you with common tasks like sending texts, making video calls, using email, 
            browsing the internet safely, or using AI tools like ChatGPT.
          </p>
          <p className="text-gray-600">
            Type your question, speak it aloud, or choose from the common topics below.
          </p>
        </CardContent>
      </Card>

      {/* Question Input */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2">
            <HelpCircle className="h-5 w-5" />
            What would you like to learn?
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <form onSubmit={handleFormSubmit} className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="flex-1">
                <Input
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="Type your question here... (e.g., 'How do I send a photo?')"
                  className="text-lg py-3 h-auto"
                  disabled={isLoading}
                />
              </div>
              <VoiceButton
                onTranscript={handleVoiceTranscript}
                size="lg"
                disabled={isLoading}
              />
              <Button
                type="submit"
                disabled={!question.trim() || isLoading}
                size="lg"
                className="px-6"
              >
                {isLoading ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <Send className="h-5 w-5" />
                )}
              </Button>
            </div>
          </form>

          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={simplifyMode}
                onChange={(e) => setSimplifyMode(e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-sm">Use simpler language</span>
            </label>
          </div>
        </CardContent>
      </Card>

      {/* Error Display */}
      {error && (
        <Card className="border-red-200 bg-red-50">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-red-600 mt-0.5" />
              <div>
                <p className="text-red-800 font-medium">{error}</p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleTryAgain}
                  className="mt-2"
                >
                  Try Again
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Response Display */}
      {response && (
        <div className="space-y-4">
          {/* Answer */}
          <Card className="border-green-200 bg-green-50">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl text-green-800">Here's how to do it:</CardTitle>
                <SpeakButton text={response.answer} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-gray-700 whitespace-pre-line leading-relaxed">
                {response.answer}
              </div>
            </CardContent>
          </Card>

          {/* Steps */}
          {response.steps.length > 0 && (
            <StepList steps={response.steps} />
          )}

          {/* Safety Notes */}
          {response.safetyNotes.length > 0 && (
            <Card className="border-orange-200 bg-orange-50">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2 text-orange-800">
                  <Shield className="h-5 w-5" />
                  Safety Tips
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {response.safetyNotes.map((note, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-orange-600 mt-1">⚠️</span>
                      <span className="text-gray-700">{note}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}

          {/* Follow-up Questions */}
          {response.followUpQuestions && response.followUpQuestions.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">You might also want to know:</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {response.followUpQuestions.map((followUpQuestion, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      onClick={() => handleTopicClick(followUpQuestion)}
                      className="h-auto p-3 text-left whitespace-normal"
                    >
                      <ArrowRight className="h-4 w-4 mr-2 flex-shrink-0" />
                      <span>{followUpQuestion}</span>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          <div className="text-center">
            <Button
              variant="outline"
              onClick={handleTryAgain}
              className="mt-4"
            >
              Ask Another Question
            </Button>
          </div>
        </div>
      )}

      {/* Preset Topics */}
      {!response && topics.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Common Questions</CardTitle>
            <p className="text-gray-600">Click on any topic to get step-by-step help:</p>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {topics.map((topic) => (
                <TopicChip
                  key={topic.id}
                  title={topic.title}
                  prompt={topic.prompt}
                  onClick={handleTopicClick}
                />
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Help Text */}
      {!response && (
        <Card className="bg-gray-50">
          <CardContent className="p-6 text-center">
            <p className="text-gray-600">
              <strong>Remember:</strong> There are no silly questions here. 
              I'm here to help you learn at your own pace, and everything is explained 
              in simple terms without confusing technical jargon.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}