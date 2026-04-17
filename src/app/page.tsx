import Link from 'next/link'
import { Hero } from '@/components/hero'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { LargeButton } from '@/components/large-button'
import { 
  GraduationCap, 
  ShieldCheck, 
  Target, 
  Users, 
  Heart,
  Volume2,
  Eye,
  MousePointer,
  Keyboard,
  ArrowRight,
  CheckCircle
} from 'lucide-react'
import { APP_NAME, ACCESSIBILITY_FEATURES } from '@/lib/constants'

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">{APP_NAME}</span>
            </div>
            <Link href="/app">
              <Button variant="outline" className="font-semibold">
                Enter App
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <Hero />

      {/* Feature Benefits Section */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Everything you need to feel confident with technology
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Designed specifically for seniors, with large buttons, clear instructions, and patient guidance
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <Card className="h-full">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <GraduationCap className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-2xl font-bold">Learn</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-base text-muted-foreground mb-4">
                  Get step-by-step help with everyday tech tasks
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-sm">
                    <span className="text-green-600 font-bold">✓</span>
                    <span>Plain English instructions</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <span className="text-green-600 font-bold">✓</span>
                    <span>Voice guidance available</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <span className="text-green-600 font-bold">✓</span>
                    <span>No technical jargon</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="h-full">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <ShieldCheck className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-2xl font-bold">Check</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-base text-muted-foreground mb-4">
                  Analyze messages for scam warning signs
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-sm">
                    <span className="text-green-600 font-bold">✓</span>
                    <span>Instant scam detection</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <span className="text-green-600 font-bold">✓</span>
                    <span>Clear safety advice</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <span className="text-green-600 font-bold">✓</span>
                    <span>Learn red flags to watch for</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="h-full">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <Target className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-2xl font-bold">Practice</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-base text-muted-foreground mb-4">
                  Build confidence in a safe environment
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-sm">
                    <span className="text-green-600 font-bold">✓</span>
                    <span>Risk-free practice scenarios</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <span className="text-green-600 font-bold">✓</span>
                    <span>Interactive learning</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <span className="text-green-600 font-bold">✓</span>
                    <span>Build digital confidence</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Accessibility Highlights */}
      <section className="py-24 bg-blue-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Built for accessibility and ease of use
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Every detail designed with seniors in mind
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ACCESSIBILITY_FEATURES.map((feature, index) => (
              <div key={index} className="flex items-start gap-3 rounded-lg bg-white p-6 shadow-sm">
                <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                <span className="text-gray-900">{feature}</span>
              </div>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-2 gap-8 md:grid-cols-4">
            <div className="text-center">
              <Volume2 className="h-12 w-12 text-blue-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900">Voice Guidance</h3>
              <p className="text-sm text-gray-600">Hear instructions read aloud</p>
            </div>
            
            <div className="text-center">
              <Eye className="h-12 w-12 text-green-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900">High Contrast</h3>
              <p className="text-sm text-gray-600">Better visibility options</p>
            </div>
            
            <div className="text-center">
              <MousePointer className="h-12 w-12 text-purple-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900">Large Buttons</h3>
              <p className="text-sm text-gray-600">Easy to tap and click</p>
            </div>
            
            <div className="text-center">
              <Keyboard className="h-12 w-12 text-orange-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900">Simple Navigation</h3>
              <p className="text-sm text-gray-600">No confusing menus</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <Card className="border-2 border-blue-200 bg-blue-50">
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
                  <ShieldCheck className="h-8 w-8 text-blue-600" />
                </div>
                <CardTitle className="text-2xl font-bold text-gray-900">
                  Ready for Senior Centers and Community Organizations
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">For Seniors</h4>
                    <ul className="space-y-2 text-gray-600">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                        No account required to get started
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                        Works on phones, tablets, and computers
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                        Never asks for personal information
                      </li>
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">For Staff & Volunteers</h4>
                    <ul className="space-y-2 text-gray-600">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                        Quick reference mode for common questions
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                        Demo scenarios for group teaching
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                        Easy deployment and setup
                      </li>
                    </ul>
                  </div>
                </div>
                
                <div className="border-t pt-6">
                  <div className="flex items-center justify-center gap-6">
                    <Link href="/app/staff">
                      <Button variant="outline" size="lg" className="font-semibold">
                        <Users className="mr-2 h-5 w-5" />
                        Staff Mode
                      </Button>
                    </Link>
                    <Link href="/app">
                      <LargeButton size="lg" className="bg-blue-600 hover:bg-blue-700 text-white">
                        Try It Now
                      </LargeButton>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <ShieldCheck className="h-6 w-6" />
              <span className="text-lg font-semibold">{APP_NAME}</span>
            </div>
            
            <p className="text-gray-300 max-w-2xl">
              Created for the hackathon by Aryan Choudhary (aryancta@gmail.com). 
              This project demonstrates how AI can be made accessible and trustworthy for senior citizens.
            </p>
            
            <div className="text-sm text-gray-400 mt-8">
              <p>Built with accessibility, safety, and dignity in mind.</p>
              <p className="mt-1">No data is collected. No accounts required. Always free.</p>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}