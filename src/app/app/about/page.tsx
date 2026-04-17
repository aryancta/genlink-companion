import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { 
  Info, 
  Shield, 
  Heart,
  Lock,
  Eye,
  Users,
  CheckCircle,
  ExternalLink,
  ArrowLeft
} from 'lucide-react'
import { APP_NAME, SAFETY_PRINCIPLES } from '@/lib/constants'

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Introduction */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
        <CardHeader>
          <CardTitle className="text-2xl flex items-center gap-2">
            <Info className="h-6 w-6 text-blue-600" />
            About {APP_NAME}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-lg text-gray-700 leading-relaxed">
            {APP_NAME} is designed specifically for seniors to provide simple, trustworthy guidance 
            on everyday technology tasks and help identify potential scams. Our mission is to make 
            technology accessible, safe, and confidence-building for older adults.
          </p>
        </CardContent>
      </Card>

      {/* What This App Does */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2">
            <Heart className="h-5 w-5 text-red-500" />
            What This App Does
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-600" />
                We Help You
              </h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Learn how to use phones, tablets, and computers</li>
                <li>• Send texts, make video calls, and use email safely</li>
                <li>• Understand AI tools like ChatGPT</li>
                <li>• Identify suspicious messages and emails</li>
                <li>• Practice digital skills in a safe environment</li>
                <li>• Build confidence with technology</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                <Shield className="h-5 w-5 text-blue-600" />
                We Keep You Safe
              </h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Never ask for personal information</li>
                <li>• Don't store or share your data</li>
                <li>• Provide clear warnings about scams</li>
                <li>• Use simple, honest language</li>
                <li>• Give you control over all settings</li>
                <li>• Work without requiring accounts</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Privacy & Safety */}
      <Card className="border-green-200 bg-green-50">
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2 text-green-800">
            <Lock className="h-5 w-5" />
            Your Privacy & Safety
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-green-900 mb-2">What We Don't Collect</h4>
              <ul className="space-y-1 text-green-800 text-sm">
                <li>✓ No personal information</li>
                <li>✓ No passwords or account data</li>
                <li>✓ No location tracking</li>
                <li>✓ No browsing history</li>
                <li>✓ No voice recordings saved</li>
                <li>✓ No messages stored permanently</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-green-900 mb-2">What We Do Store</h4>
              <ul className="space-y-1 text-green-800 text-sm">
                <li>• Your accessibility preferences (locally on your device)</li>
                <li>• Practice completion badges (to encourage you)</li>
                <li>• Anonymous usage statistics (to improve the app)</li>
                <li>• Nothing that could identify you personally</li>
              </ul>
            </div>
          </div>
          
          <div className="p-4 bg-white rounded-lg border border-green-300">
            <p className="text-green-800 font-medium">
              <Lock className="h-4 w-4 inline mr-2" />
              Your privacy is our priority. This app is designed to help you, not collect data about you.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* How the Scam Checker Works */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2">
            <Eye className="h-5 w-5" />
            How the Scam Checker Works
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-gray-700 leading-relaxed">
            Our scam checker analyzes messages for common warning signs using established patterns 
            that scammers typically use. It looks for things like:
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-red-50 rounded-lg">
              <h4 className="font-semibold text-red-800 mb-2">Red Flags We Check For</h4>
              <ul className="text-sm text-red-700 space-y-1">
                <li>• Urgent language and time pressure</li>
                <li>• Requests for personal information</li>
                <li>• Suspicious links and attachments</li>
                <li>• Offers that seem too good to be true</li>
                <li>• Impersonation of trusted organizations</li>
                <li>• Requests for gift cards or wire transfers</li>
              </ul>
            </div>
            
            <div className="p-4 bg-blue-50 rounded-lg">
              <h4 className="font-semibold text-blue-800 mb-2">What We Tell You</h4>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• Clear risk level: Safe, Caution, or Likely Scam</li>
                <li>• Specific reasons for our assessment</li>
                <li>• Highlighted suspicious phrases</li>
                <li>• Recommended actions to stay safe</li>
                <li>• Plain-English explanations</li>
              </ul>
            </div>
          </div>
          
          <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-300">
            <p className="text-yellow-800">
              <strong>Important:</strong> The scam checker is a helpful tool, but your instincts matter too. 
              When in doubt, don't respond to the message and verify directly with the organization using 
              contact information you find yourself.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Safety Guidelines */}
      <Card className="border-orange-200 bg-orange-50">
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2 text-orange-800">
            <Shield className="h-5 w-5" />
            Important Safety Guidelines
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {SAFETY_PRINCIPLES.map((principle, index) => (
              <div key={index} className="flex items-start gap-3 p-3 bg-white rounded border">
                <span className="bg-orange-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                  {index + 1}
                </span>
                <span className="text-orange-900">{principle}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Senior Center Ready */}
      <Card className="border-purple-200 bg-purple-50">
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2 text-purple-800">
            <Users className="h-5 w-5" />
            Ready for Senior Centers
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-purple-700 mb-4 leading-relaxed">
            This app is designed to be deployed in senior centers, community organizations, 
            and anywhere seniors gather to learn about technology. It includes special features 
            for staff and volunteers to help facilitate group learning and support.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-semibold text-purple-900 mb-2">For Organizations</h4>
              <ul className="space-y-1 text-purple-700 text-sm">
                <li>• No complex setup or accounts required</li>
                <li>• Works on any device with a web browser</li>
                <li>• Staff helper mode for volunteers</li>
                <li>• Printable reference materials</li>
                <li>• Group demo and teaching tools</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-purple-900 mb-2">For Seniors</h4>
              <ul className="space-y-1 text-purple-700 text-sm">
                <li>• Large text and simple navigation</li>
                <li>• Voice input and audio output</li>
                <li>• No fear of "breaking" anything</li>
                <li>• Patient, encouraging guidance</li>
                <li>• Safe practice environment</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Project Information */}
      <Card className="bg-gray-50">
        <CardHeader>
          <CardTitle className="text-xl">Project Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-gray-700">
            {APP_NAME} was created for a hackathon by <strong>Aryan Choudhary</strong> (aryancta@gmail.com) 
            to demonstrate how AI and technology can be made accessible and trustworthy for senior citizens.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-white rounded border">
              <h4 className="font-semibold mb-2">Built With</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Next.js 14 with TypeScript</li>
                <li>• Tailwind CSS for responsive design</li>
                <li>• SQLite database with Prisma ORM</li>
                <li>• Browser Speech APIs for voice features</li>
                <li>• Senior-first accessibility principles</li>
              </ul>
            </div>
            
            <div className="p-4 bg-white rounded border">
              <h4 className="font-semibold mb-2">Key Features</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Plain-language tech guidance</li>
                <li>• Real-time scam detection</li>
                <li>• Interactive practice scenarios</li>
                <li>• Voice input and output</li>
                <li>• Comprehensive accessibility options</li>
              </ul>
            </div>
          </div>
          
          <div className="text-center p-4 bg-blue-100 rounded">
            <p className="text-blue-800">
              <strong>Mission:</strong> Making technology accessible, safe, and confidence-building for seniors everywhere.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex justify-center">
        <Link href="/app">
          <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back to Dashboard
          </Button>
        </Link>
      </div>
    </div>
  )
}