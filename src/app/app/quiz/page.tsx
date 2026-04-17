'use client'

import * as React from 'react'
import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ProgressBar } from '@/components/progress-bar'
import { SpeakButton } from '@/components/voice-button'
import { 
  Brain, 
  CheckCircle, 
  XCircle,
  ArrowRight, 
  RotateCcw,
  Trophy,
  AlertTriangle,
  BookOpen,
  Target
} from 'lucide-react'
import { QuizQuestion, QuizResult } from '@/types'

export default function QuizPage() {
  const [questions, setQuestions] = useState<QuizQuestion[]>([])
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({})
  const [showResult, setShowResult] = useState(false)
  const [quizResult, setQuizResult] = useState<QuizResult | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showExplanation, setShowExplanation] = useState(false)

  useEffect(() => {
    const loadQuestions = async () => {
      try {
        const res = await fetch('/api/quiz')
        const data = await res.json()
        setQuestions(data.questions || [])
      } catch (error) {
        console.error('Failed to load quiz questions:', error)
      }
    }
    loadQuestions()
  }, [])

  const handleAnswerSelect = (answerIndex: number) => {
    const currentQuestion = questions[currentQuestionIndex]
    setSelectedAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: answerIndex
    }))
  }

  const handleNextQuestion = () => {
    setShowExplanation(false)
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
    } else {
      submitQuiz()
    }
  }

  const handlePreviousQuestion = () => {
    setShowExplanation(false)
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1)
    }
  }

  const submitQuiz = async () => {
    setIsSubmitting(true)
    
    try {
      const answers = Object.entries(selectedAnswers).map(([questionId, selectedIndex]) => ({
        questionId,
        selectedIndex
      }))

      const res = await fetch('/api/quiz/score', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ answers }),
      })

      const result: QuizResult = await res.json()
      setQuizResult(result)
      setShowResult(true)
    } catch (error) {
      console.error('Failed to submit quiz:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleRestart = () => {
    setCurrentQuestionIndex(0)
    setSelectedAnswers({})
    setShowResult(false)
    setQuizResult(null)
    setShowExplanation(false)
  }

  const getResultColor = (score: number, total: number) => {
    const percentage = (score / total) * 100
    if (percentage >= 80) return 'text-green-600'
    if (percentage >= 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getResultIcon = (score: number, total: number) => {
    const percentage = (score / total) * 100
    if (percentage >= 80) return <Trophy className="h-8 w-8 text-yellow-500" />
    if (percentage >= 60) return <Target className="h-8 w-8 text-blue-500" />
    return <BookOpen className="h-8 w-8 text-orange-500" />
  }

  if (questions.length === 0) {
    return (
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardContent className="p-8 text-center">
            <div className="animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-3/4 mx-auto mb-4"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2 mx-auto"></div>
            </div>
            <p className="text-gray-500 mt-4">Loading quiz questions...</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (showResult && quizResult) {
    const percentage = Math.round((quizResult.score / quizResult.total) * 100)
    
    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <Card className="text-center">
          <CardHeader>
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center">
              {getResultIcon(quizResult.score, quizResult.total)}
            </div>
            <CardTitle className="text-2xl">Quiz Complete!</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <div className={`text-4xl font-bold mb-2 ${getResultColor(quizResult.score, quizResult.total)}`}>
                {quizResult.score} / {quizResult.total}
              </div>
              <div className="text-lg text-gray-600 mb-4">
                {percentage}% correct
              </div>
              <ProgressBar 
                current={quizResult.score} 
                total={quizResult.total}
                size="lg"
              />
            </div>

            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <p className="text-lg text-gray-700 mb-4">{quizResult.summary}</p>
              <SpeakButton text={quizResult.summary} />
            </div>

            {quizResult.missedConcepts.length > 0 && (
              <Card className="border-orange-200 bg-orange-50">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2 text-orange-800">
                    <AlertTriangle className="h-5 w-5" />
                    Areas to Review
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {quizResult.missedConcepts.map((concept, index) => (
                      <Badge key={index} variant="outline" className="text-orange-700 border-orange-300">
                        {concept.charAt(0).toUpperCase() + concept.slice(1)}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button onClick={handleRestart} variant="outline" size="lg">
                <RotateCcw className="h-5 w-5 mr-2" />
                Take Quiz Again
              </Button>
              <Button onClick={() => window.location.href = '/app'} size="lg">
                Back to Dashboard
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  const currentQuestion = questions[currentQuestionIndex]
  const selectedAnswer = selectedAnswers[currentQuestion.id]
  const hasAnswered = selectedAnswer !== undefined
  const isCorrect = hasAnswered && selectedAnswer === currentQuestion.correctIndex
  const isIncorrect = hasAnswered && selectedAnswer !== currentQuestion.correctIndex

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Introduction */}
      {currentQuestionIndex === 0 && !hasAnswered && (
        <Card className="bg-gradient-to-r from-orange-50 to-yellow-50 border-orange-200">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-2">
              <Brain className="h-6 w-6 text-orange-600" />
              Scam Detection Quiz
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg text-gray-700 mb-4">
              Test your ability to spot common scam tactics. Each question shows you a real-world example.
            </p>
            <div className="flex items-start gap-2 p-3 bg-orange-100 rounded-lg">
              <AlertTriangle className="h-5 w-5 text-orange-600 mt-0.5 flex-shrink-0" />
              <p className="text-sm text-orange-800">
                <strong>Learning opportunity:</strong> Don't worry about getting every answer right. 
                The goal is to learn and improve your scam detection skills.
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Progress */}
      <Card>
        <CardContent className="p-4">
          <ProgressBar 
            current={currentQuestionIndex + 1} 
            total={questions.length}
          />
        </CardContent>
      </Card>

      {/* Question */}
      <Card className="border-2">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-xl">
              Question {currentQuestionIndex + 1} of {questions.length}
            </CardTitle>
            <SpeakButton text={currentQuestion.prompt} />
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-lg leading-relaxed p-6 bg-gray-50 rounded-lg">
            {currentQuestion.prompt}
          </div>

          {/* Answer Options */}
          <div className="space-y-3">
            {currentQuestion.options.map((option, index) => {
              let buttonClass = 'justify-start text-left h-auto p-4 whitespace-normal'
              let icon = null

              if (hasAnswered) {
                if (index === currentQuestion.correctIndex) {
                  buttonClass += ' bg-green-100 border-green-300 text-green-800 hover:bg-green-100'
                  icon = <CheckCircle className="h-5 w-5 text-green-600 mr-3 flex-shrink-0" />
                } else if (index === selectedAnswer) {
                  buttonClass += ' bg-red-100 border-red-300 text-red-800 hover:bg-red-100'
                  icon = <XCircle className="h-5 w-5 text-red-600 mr-3 flex-shrink-0" />
                } else {
                  buttonClass += ' opacity-60'
                }
              } else {
                buttonClass += selectedAnswer === index 
                  ? ' bg-blue-100 border-blue-300' 
                  : ' hover:bg-gray-50'
              }

              return (
                <Button
                  key={index}
                  variant="outline"
                  onClick={() => !hasAnswered && handleAnswerSelect(index)}
                  disabled={hasAnswered}
                  className={buttonClass}
                >
                  {icon}
                  <span className="flex-1">{option}</span>
                </Button>
              )
            })}
          </div>

          {/* Explanation */}
          {hasAnswered && (
            <Card className={isCorrect ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}>
              <CardHeader>
                <CardTitle className={`text-lg flex items-center gap-2 ${
                  isCorrect ? 'text-green-800' : 'text-red-800'
                }`}>
                  {isCorrect ? (
                    <>
                      <CheckCircle className="h-5 w-5" />
                      Correct!
                    </>
                  ) : (
                    <>
                      <XCircle className="h-5 w-5" />
                      Not quite right
                    </>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed">
                  {currentQuestion.explanation}
                </p>
                <div className="mt-3">
                  <SpeakButton 
                    text={currentQuestion.explanation}
                    variant="outline"
                    size="sm"
                  >
                    Read Explanation
                  </SpeakButton>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Navigation */}
          <div className="flex justify-between items-center pt-4">
            <Button
              variant="outline"
              onClick={handlePreviousQuestion}
              disabled={currentQuestionIndex === 0}
            >
              Previous
            </Button>

            <div className="text-sm text-gray-500">
              {Object.keys(selectedAnswers).length} of {questions.length} answered
            </div>

            <Button
              onClick={handleNextQuestion}
              disabled={!hasAnswered || isSubmitting}
              size="lg"
            >
              {isSubmitting ? (
                'Submitting...'
              ) : currentQuestionIndex === questions.length - 1 ? (
                'Finish Quiz'
              ) : (
                <>
                  Next Question
                  <ArrowRight className="h-4 w-4 ml-2" />
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Tips */}
      <Card className="bg-gray-50">
        <CardContent className="p-6 text-center">
          <p className="text-gray-600">
            <strong>Remember:</strong> In real life, if you're ever unsure about a message, 
            don't respond to it. Instead, contact the organization directly using a phone number 
            or website you find yourself.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}