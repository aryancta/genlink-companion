import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { LargeButton } from '@/components/large-button'
import { 
  MessageCircleQuestion, 
  Shield, 
  Play, 
  Brain,
  Volume2,
  Settings,
  Lightbulb,
  Heart
} from 'lucide-react'

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <Card className="bg-gradient-to-r from-blue-50 to-teal-50 border-blue-200">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Heart className="h-6 w-6 text-red-500" />
            Welcome to GenLink Companion
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-lg text-gray-700 mb-4">
            Your friendly AI coach is here to help you learn, stay safe, and build confidence with technology.
          </p>
          <p className="text-gray-600">
            Choose what you'd like to do today. Everything is designed to be simple, safe, and supportive.
          </p>
        </CardContent>
      </Card>

      {/* Main Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link href="/app/coach">
          <Card className="card-hover h-full cursor-pointer border-2 hover:border-blue-300">
            <CardContent className="p-8 text-center">
              <MessageCircleQuestion className="h-16 w-16 text-blue-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-3">How Do I...?</h2>
              <p className="text-gray-600 mb-4">
                Get step-by-step help with phone, tablet, and computer tasks
              </p>
              <div className="text-sm text-gray-500">
                Ask about texting, video calls, emails, and more
              </div>
            </CardContent>
          </Card>
        </Link>

        <Link href="/app/scam-check">
          <Card className="card-hover h-full cursor-pointer border-2 hover:border-green-300">
            <CardContent className="p-8 text-center">
              <Shield className="h-16 w-16 text-green-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-3">Check a Message</h2>
              <p className="text-gray-600 mb-4">
                Find out if a text or email might be a scam
              </p>
              <div className="text-sm text-gray-500">
                Paste any suspicious message for safety advice
              </div>
            </CardContent>
          </Card>
        </Link>

        <Link href="/app/practice">
          <Card className="card-hover h-full cursor-pointer border-2 hover:border-purple-300">
            <CardContent className="p-8 text-center">
              <Play className="h-16 w-16 text-purple-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-3">Practice Mode</h2>
              <p className="text-gray-600 mb-4">
                Learn in a safe environment with guided practice
              </p>
              <div className="text-sm text-gray-500">
                Build confidence without any risk
              </div>
            </CardContent>
          </Card>
        </Link>

        <Link href="/app/quiz">
          <Card className="card-hover h-full cursor-pointer border-2 hover:border-orange-300">
            <CardContent className="p-8 text-center">
              <Brain className="h-16 w-16 text-orange-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-3">Scam Quiz</h2>
              <p className="text-gray-600 mb-4">
                Test your ability to spot scams with real examples
              </p>
              <div className="text-sm text-gray-500">
                Learn to protect yourself and others
              </div>
            </CardContent>
          </Card>
        </Link>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gray-50">
          <CardContent className="p-6 text-center">
            <Volume2 className="h-8 w-8 text-blue-600 mx-auto mb-3" />
            <h3 className="font-semibold mb-2">Voice Help</h3>
            <p className="text-sm text-gray-600 mb-3">
              Speak your questions and hear answers read aloud
            </p>
            <Link href="/app/coach">
              <LargeButton variant="secondary" size="md">
                Try Voice Help
              </LargeButton>
            </Link>
          </CardContent>
        </Card>

        <Card className="bg-gray-50">
          <CardContent className="p-6 text-center">
            <Settings className="h-8 w-8 text-gray-600 mx-auto mb-3" />
            <h3 className="font-semibold mb-2">Adjust Settings</h3>
            <p className="text-sm text-gray-600 mb-3">
              Make text bigger, enable high contrast, and more
            </p>
            <Link href="/app/settings">
              <LargeButton variant="secondary" size="md">
                Open Settings
              </LargeButton>
            </Link>
          </CardContent>
        </Card>

        <Card className="bg-gray-50">
          <CardContent className="p-6 text-center">
            <Lightbulb className="h-8 w-8 text-yellow-600 mx-auto mb-3" />
            <h3 className="font-semibold mb-2">Safety Tips</h3>
            <p className="text-sm text-gray-600 mb-3">
              Learn about staying safe online and avoiding scams
            </p>
            <Link href="/app/about">
              <LargeButton variant="secondary" size="md">
                Learn More
              </LargeButton>
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity Placeholder */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Suggested Topics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <Link href="/app/coach" className="block">
              <div className="p-3 rounded-lg bg-blue-50 hover:bg-blue-100 transition-colors">
                <span className="text-sm font-medium text-blue-900">How do I send a photo?</span>
              </div>
            </Link>
            
            <Link href="/app/coach" className="block">
              <div className="p-3 rounded-lg bg-green-50 hover:bg-green-100 transition-colors">
                <span className="text-sm font-medium text-green-900">How do I join a video call?</span>
              </div>
            </Link>
            
            <Link href="/app/coach" className="block">
              <div className="p-3 rounded-lg bg-purple-50 hover:bg-purple-100 transition-colors">
                <span className="text-sm font-medium text-purple-900">How do I use ChatGPT safely?</span>
              </div>
            </Link>
            
            <Link href="/app/scam-check" className="block">
              <div className="p-3 rounded-lg bg-orange-50 hover:bg-orange-100 transition-colors">
                <span className="text-sm font-medium text-orange-900">Check a suspicious email</span>
              </div>
            </Link>
            
            <Link href="/app/practice" className="block">
              <div className="p-3 rounded-lg bg-teal-50 hover:bg-teal-100 transition-colors">
                <span className="text-sm font-medium text-teal-900">Practice spotting scams</span>
              </div>
            </Link>
            
            <Link href="/app/quiz" className="block">
              <div className="p-3 rounded-lg bg-red-50 hover:bg-red-100 transition-colors">
                <span className="text-sm font-medium text-red-900">Take the scam quiz</span>
              </div>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}