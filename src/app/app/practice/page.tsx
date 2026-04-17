'use client'

import * as React from 'react'
import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ProgressBar } from '@/components/progress-bar'
import { SpeakButton } from '@/components/voice-button'
import { 
  Play, 
  CheckCircle, 
  ArrowRight, 
  ArrowLeft,
  RotateCcw,
  Lightbulb,
  Trophy,
  Target,
  BookOpen
} from 'lucide-react'
import { PracticeScenario } from '@/types'
import { CONFIDENCE_BADGES } from '@/lib/constants'
import { cn } from '@/lib/utils'

export default function PracticePage() {
  const [scenarios, setScenarios] = useState<PracticeScenario[]>([])
  const [selectedScenario, setSelectedScenario] = useState<PracticeScenario | null>(null)
  const [currentStep, setCurrentStep] = useState(0)
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set())
  const [showHints, setShowHints] = useState(false)
  const [isCompleted, setIsCompleted] = useState(false)
  const [confidenceBadge, setConfidenceBadge] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    const loadScenarios = async () => {
      try {
        const res = await fetch('/api/practice-scenarios')
        const data = await res.json()
        setScenarios(data.scenarios || [])
      } catch (error) {
        console.error('Failed to load practice scenarios:', error)
      }
    }
    loadScenarios()
  }, [])

  const handleSelectScenario = (scenario: PracticeScenario) => {
    setSelectedScenario(scenario)
    setCurrentStep(0)
    setCompletedSteps(new Set())
    setShowHints(false)
    setIsCompleted(false)
    setConfidenceBadge(null)
  }

  const handleStepComplete = () => {
    const newCompletedSteps = new Set(completedSteps)
    newCompletedSteps.add(currentStep)
    setCompletedSteps(newCompletedSteps)

    if (currentStep < selectedScenario!.steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      completeScenario(newCompletedSteps.size)
    }
  }

  const handlePreviousStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleNextStep = () => {
    if (currentStep < selectedScenario!.steps.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const completeScenario = async (completedCount: number) => {
    setIsLoading(true)
    setIsCompleted(true)
    
    if (selectedScenario) {
      try {
        const res = await fetch('/api/practice/complete', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            scenarioId: selectedScenario.id,
            completedSteps: completedCount,
            totalSteps: selectedScenario.steps.length
          }),
        })

        const data = await res.json()
        setConfidenceBadge(data.confidenceBadge)
      } catch (error) {
        console.error('Failed to save completion:', error)
        setConfidenceBadge('getting-started')
      }
    }
    setIsLoading(false)
  }

  const handleRestart = () => {
    setSelectedScenario(null)
    setCurrentStep(0)
    setCompletedSteps(new Set())
    setShowHints(false)
    setIsCompleted(false)
    setConfidenceBadge(null)
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return 'bg-green-100 text-green-800'
      case 'medium':
        return 'bg-yellow-100 text-yellow-800'
      case 'advanced':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  if (!selectedScenario) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Introduction */}
        <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-2">
              <Target className="h-6 w-6 text-purple-600" />
              Practice Mode - Learn by Doing
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg text-gray-700 mb-4">
              Practice important digital skills in a safe, guided environment. 
              Each scenario walks you through real situations step by step.
            </p>
            <div className="flex items-start gap-2 p-3 bg-purple-100 rounded-lg">
              <Trophy className="h-5 w-5 text-purple-600 mt-0.5 flex-shrink-0" />
              <p className="text-sm text-purple-800">
                <strong>Safe to practice:</strong> Nothing you do here affects your real accounts or devices.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Scenario Selection */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {scenarios.map((scenario) => (
            <Card key={scenario.id} className="card-hover cursor-pointer" onClick={() => handleSelectScenario(scenario)}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <CardTitle className="text-xl">{scenario.title}</CardTitle>
                  <Badge className={getDifficultyColor(scenario.difficulty)}>
                    {scenario.difficulty}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-600">{scenario.description}</p>
                
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <BookOpen className="h-4 w-4" />
                  <span>{scenario.steps.length} steps</span>
                </div>

                <Button size="lg" className="w-full">
                  <Play className="h-5 w-5 mr-2" />
                  Start Practice
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Benefits */}
        <Card className="bg-gray-50">
          <CardHeader>
            <CardTitle className="text-xl">Why practice?</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <CheckCircle className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <h3 className="font-semibold mb-1">Build Confidence</h3>
                <p className="text-sm text-gray-600">Practice without fear of making mistakes</p>
              </div>
              <div className="text-center">
                <Target className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <h3 className="font-semibold mb-1">Learn by Doing</h3>
                <p className="text-sm text-gray-600">Hands-on experience is the best teacher</p>
              </div>
              <div className="text-center">
                <Trophy className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
                <h3 className="font-semibold mb-1">Track Progress</h3>
                <p className="text-sm text-gray-600">See how your skills improve over time</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (isCompleted) {
    const badge = confidenceBadge ? CONFIDENCE_BADGES[confidenceBadge as keyof typeof CONFIDENCE_BADGES] : null

    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200 text-center">
          <CardHeader>
            <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
              <Trophy className="h-10 w-10 text-green-600" />
            </div>
            <CardTitle className="text-2xl text-green-800">Congratulations!</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-lg text-gray-700">
              You completed "{selectedScenario.title}" and finished {completedSteps.size} out of {selectedScenario.steps.length} steps.
            </p>
            
            {badge && (
              <div className="flex flex-col items-center gap-2">
                <Badge className={cn('px-4 py-2 text-lg', badge.color)}>
                  {badge.label}
                </Badge>
                <p className="text-sm text-gray-600">{badge.description}</p>
              </div>
            )}

            <ProgressBar 
              current={completedSteps.size} 
              total={selectedScenario.steps.length}
              size="lg"
            />

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button onClick={handleRestart} variant="outline" size="lg">
                <RotateCcw className="h-5 w-5 mr-2" />
                Try Another
              </Button>
              <Button onClick={() => setSelectedScenario(null)} size="lg">
                <ArrowLeft className="h-5 w-5 mr-2" />
                Back to Practice
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  const currentStepData = selectedScenario.steps[currentStep]
  const isCurrentStepCompleted = completedSteps.has(currentStep)

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl">{selectedScenario.title}</CardTitle>
              <p className="text-gray-600 mt-1">{selectedScenario.description}</p>
            </div>
            <Badge className={getDifficultyColor(selectedScenario.difficulty)}>
              {selectedScenario.difficulty}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <ProgressBar 
            current={completedSteps.size} 
            total={selectedScenario.steps.length}
            size="lg"
          />
        </CardContent>
      </Card>

      {/* Current Step */}
      <Card className="border-2 border-blue-200">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-xl">
              Step {currentStep + 1} of {selectedScenario.steps.length}
            </CardTitle>
            <SpeakButton text={currentStepData} />
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-lg leading-relaxed p-6 bg-blue-50 rounded-lg">
            {currentStepData}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                onClick={handlePreviousStep}
                disabled={currentStep === 0}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Previous
              </Button>
              
              {currentStep < selectedScenario.steps.length - 1 && (
                <Button
                  variant="outline"
                  onClick={handleNextStep}
                >
                  Skip Step
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              )}
            </div>

            <Button
              onClick={handleStepComplete}
              size="lg"
              className={isCurrentStepCompleted ? 'bg-green-600 hover:bg-green-700' : ''}
            >
              <CheckCircle className="h-5 w-5 mr-2" />
              {isCurrentStepCompleted ? 'Step Completed' : 'Mark Complete'}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Hints */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg flex items-center gap-2">
              <Lightbulb className="h-5 w-5" />
              Need Help?
            </CardTitle>
            <Button
              variant="outline"
              onClick={() => setShowHints(!showHints)}
            >
              {showHints ? 'Hide' : 'Show'} Hints
            </Button>
          </div>
        </CardHeader>
        {showHints && (
          <CardContent>
            <div className="space-y-2">
              {selectedScenario.tips.map((tip, index) => (
                <div key={index} className="flex items-start gap-2 p-3 bg-yellow-50 rounded-lg">
                  <span className="text-yellow-600 mt-1">💡</span>
                  <span className="text-gray-700">{tip}</span>
                </div>
              ))}
            </div>
          </CardContent>
        )}
      </Card>

      {/* Navigation */}
      <div className="flex justify-between">
        <Button
          variant="outline"
          onClick={() => setSelectedScenario(null)}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Scenarios
        </Button>

        {completedSteps.size === selectedScenario.steps.length && (
          <Button
            onClick={() => completeScenario(completedSteps.size)}
            size="lg"
            disabled={isLoading}
          >
            {isLoading ? 'Saving...' : 'Finish Practice'}
            <Trophy className="h-5 w-5 ml-2" />
          </Button>
        )}
      </div>
    </div>
  )
}