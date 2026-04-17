'use client'

import * as React from 'react'
import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Users, 
  Copy, 
  ExternalLink,
  Book,
  Shield,
  MessageCircle,
  Video,
  Phone,
  Mail,
  AlertTriangle,
  CheckCircle,
  Lightbulb,
  Target,
  PlayCircle
} from 'lucide-react'
import { CoachTopic } from '@/types'
import { staffShortcuts } from '@/lib/seed-data'

export default function StaffPage() {
  const [topics, setTopics] = useState<CoachTopic[]>([])
  const [copiedText, setCopiedText] = useState<string | null>(null)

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

  const handleCopyText = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedText(label)
      setTimeout(() => setCopiedText(null), 2000)
    } catch (error) {
      console.error('Failed to copy text:', error)
    }
  }

  const quickExplanations = {
    texting: {
      title: "Sending a Text Message",
      steps: [
        "1. Open the Messages app on your phone",
        "2. Tap the + or compose button (usually at the top or bottom)",
        "3. Enter the person's name or phone number",
        "4. Tap in the message box and type your message", 
        "5. Tap the Send button (usually an arrow or 'Send')"
      ]
    },
    photo: {
      title: "Sending a Photo in Text",
      steps: [
        "1. Open your conversation in Messages",
        "2. Look for a camera icon or + button",
        "3. Tap 'Photo' or 'Camera'",
        "4. Choose 'Take Photo' or 'Choose from Gallery'",
        "5. Select your photo and tap 'Send'"
      ]
    },
    videocall: {
      title: "Joining a Video Call",
      steps: [
        "1. Look for the meeting link in your email or text",
        "2. Tap the link to open it",
        "3. Choose 'Join from Browser' if you don't have the app",
        "4. Allow camera and microphone when asked",
        "5. Enter your name and tap 'Join Meeting'"
      ]
    },
    email: {
      title: "Replying to an Email",
      steps: [
        "1. Open the email you want to reply to",
        "2. Look for the 'Reply' button (usually an arrow)",
        "3. Tap Reply",
        "4. Type your message in the text box",
        "5. Tap 'Send' when you're ready"
      ]
    }
  }

  const scamExamples = [
    {
      type: "Urgent Bank Alert",
      message: "URGENT: Your account will be closed! Click here: bit.ly/bank123",
      redFlags: ["Creates false urgency", "Suspicious shortened link", "Asks for immediate action"]
    },
    {
      type: "Fake Prize Notification", 
      message: "Congratulations! You've won $5,000! Send your SSN to claim.",
      redFlags: ["Unexpected prize", "Asks for personal info", "Too good to be true"]
    },
    {
      type: "Tech Support Scam",
      message: "This is Microsoft. Your computer has viruses. Call 1-800-SCAM now!",
      redFlags: ["Unsolicited contact", "Creates panic", "Fake phone number"]
    }
  ]

  const demoScenarios = [
    {
      title: "Show How to Check a Suspicious Text",
      description: "Walk through the scam checker with a real example",
      link: "/app/scam-check"
    },
    {
      title: "Practice Spotting Scam Signs",
      description: "Use practice mode to teach red flags",
      link: "/app/practice"
    },
    {
      title: "Take the Scam Quiz Together",
      description: "Go through quiz questions as a group",
      link: "/app/quiz"
    }
  ]

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Introduction */}
      <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
        <CardHeader>
          <CardTitle className="text-2xl flex items-center gap-2">
            <Users className="h-6 w-6 text-green-600" />
            Staff & Volunteer Helper Mode
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-lg text-gray-700 mb-4">
            Quick reference materials and tools to help you assist seniors with technology questions and scam awareness.
          </p>
          <div className="flex items-start gap-2 p-3 bg-green-100 rounded-lg">
            <Lightbulb className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
            <p className="text-sm text-green-800">
              <strong>Teaching tip:</strong> Use simple language, go slowly, and encourage questions. 
              Remember that repetition is normal and helpful.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Quick Explanations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {Object.entries(quickExplanations).map(([key, explanation]) => (
          <Card key={key} className="h-full">
            <CardHeader>
              <CardTitle className="text-lg flex items-center justify-between">
                {explanation.title}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleCopyText(
                    `${explanation.title}\n\n${explanation.steps.join('\n')}`,
                    explanation.title
                  )}
                >
                  <Copy className="h-4 w-4 mr-1" />
                  {copiedText === explanation.title ? 'Copied!' : 'Copy'}
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="space-y-2">
                {explanation.steps.map((step, index) => (
                  <li key={index} className="text-gray-700">
                    {step}
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Demo Scenarios */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2">
            <PlayCircle className="h-5 w-5" />
            Interactive Demos for Groups
          </CardTitle>
          <p className="text-gray-600">Use these scenarios to demonstrate features during workshops</p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {demoScenarios.map((scenario, index) => (
              <Card key={index} className="border-2 border-dashed border-gray-300 hover:border-blue-400 transition-colors">
                <CardContent className="p-4 text-center">
                  <h3 className="font-semibold mb-2">{scenario.title}</h3>
                  <p className="text-sm text-gray-600 mb-3">{scenario.description}</p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => window.open(scenario.link, '_blank')}
                  >
                    <ExternalLink className="h-4 w-4 mr-1" />
                    Open Demo
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Common Scam Examples */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Common Scam Examples to Discuss
          </CardTitle>
          <p className="text-gray-600">Real examples you can use in workshops and training sessions</p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {scamExamples.map((example, index) => (
              <Card key={index} className="border-orange-200 bg-orange-50">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg text-orange-800">{example.type}</CardTitle>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleCopyText(example.message, `${example.type} example`)}
                    >
                      <Copy className="h-4 w-4 mr-1" />
                      {copiedText === `${example.type} example` ? 'Copied!' : 'Copy'}
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="p-3 bg-white rounded border mb-3">
                    <p className="text-gray-700 italic">"{example.message}"</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-orange-800 mb-2">Red Flags to Point Out:</h4>
                    <ul className="space-y-1">
                      {example.redFlags.map((flag, flagIndex) => (
                        <li key={flagIndex} className="flex items-start gap-2 text-sm">
                          <AlertTriangle className="h-4 w-4 text-orange-600 mt-0.5 flex-shrink-0" />
                          <span className="text-orange-800">{flag}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Topic Quick Reference */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2">
            <Book className="h-5 w-5" />
            Quick Topic Reference
          </CardTitle>
          <p className="text-gray-600">Common questions seniors ask - click to get detailed answers</p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {topics.map((topic) => (
              <Button
                key={topic.id}
                variant="outline"
                onClick={() => window.open(`/app/coach?q=${encodeURIComponent(topic.prompt)}`, '_blank')}
                className="h-auto p-3 text-left whitespace-normal justify-start"
              >
                <div className="flex flex-col items-start w-full">
                  <span className="font-medium text-sm mb-1">{topic.title}</span>
                  <span className="text-xs text-gray-500">{topic.prompt}</span>
                </div>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Workshop Tips */}
      <Card className="bg-blue-50 border-blue-200">
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2 text-blue-800">
            <Target className="h-5 w-5" />
            Workshop Teaching Tips
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-blue-900 mb-3">Do's</h4>
              <ul className="space-y-2 text-blue-800">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Use large text and clear demonstrations</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Encourage questions and go at their pace</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Use real examples they can relate to</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Repeat important safety tips</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Practice together in a safe environment</span>
                </li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-blue-900 mb-3">Avoid</h4>
              <ul className="space-y-2 text-blue-800">
                <li className="flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Technical jargon and complex explanations</span>
                </li>
                <li className="flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Making anyone feel embarrassed about not knowing</span>
                </li>
                <li className="flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Rushing through demonstrations</span>
                </li>
                <li className="flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Using fear tactics to teach about scams</span>
                </li>
                <li className="flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Assuming they remember everything from last time</span>
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Button
          variant="outline"
          size="lg"
          onClick={() => window.open('/app', '_blank')}
          className="h-auto p-4 flex flex-col items-center"
        >
          <Users className="h-8 w-8 mb-2" />
          <span>Open Main App</span>
          <span className="text-xs text-gray-500 mt-1">For live demonstrations</span>
        </Button>
        
        <Button
          variant="outline"
          size="lg"
          onClick={() => window.open('/app/scam-check', '_blank')}
          className="h-auto p-4 flex flex-col items-center"
        >
          <Shield className="h-8 w-8 mb-2" />
          <span>Scam Checker Demo</span>
          <span className="text-xs text-gray-500 mt-1">Show scam detection</span>
        </Button>
        
        <Button
          variant="outline"
          size="lg"
          onClick={() => window.print()}
          className="h-auto p-4 flex flex-col items-center"
        >
          <Copy className="h-8 w-8 mb-2" />
          <span>Print This Page</span>
          <span className="text-xs text-gray-500 mt-1">For offline reference</span>
        </Button>
      </div>
    </div>
  )
}