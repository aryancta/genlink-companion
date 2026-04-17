'use client'

import * as React from 'react'
import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useLocalStorage } from '@/hooks/use-local-storage'
import { 
  Settings, 
  Type, 
  Eye,
  Volume2,
  Zap,
  RotateCcw,
  Save,
  CheckCircle
} from 'lucide-react'
import { AccessibilitySettings } from '@/types'
import { DEFAULT_ACCESSIBILITY_SETTINGS, applyAccessibilitySettings } from '@/lib/accessibility'

export default function SettingsPage() {
  const [settings, setSettings] = useLocalStorage<Omit<AccessibilitySettings, 'id' | 'createdAt' | 'updatedAt'>>(
    'accessibility-settings', 
    DEFAULT_ACCESSIBILITY_SETTINGS
  )
  const [isSaving, setIsSaving] = useState(false)
  const [savedMessage, setSavedMessage] = useState(false)

  // Apply settings on load and when they change
  useEffect(() => {
    applyAccessibilitySettings(settings)
  }, [settings])

  const updateSetting = <K extends keyof Omit<AccessibilitySettings, 'id' | 'createdAt' | 'updatedAt'>>(
    key: K, 
    value: Omit<AccessibilitySettings, 'id' | 'createdAt' | 'updatedAt'>[K]
  ) => {
    const newSettings = { ...settings, [key]: value }
    setSettings(newSettings)
  }

  const handleSave = async () => {
    setIsSaving(true)
    setSavedMessage(false)

    try {
      // Save to API (but don't fail if it doesn't work)
      await fetch('/api/settings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(settings),
      })
    } catch (error) {
      console.warn('Failed to save to server, but settings are saved locally')
    }

    setSavedMessage(true)
    setTimeout(() => setSavedMessage(false), 3000)
    setIsSaving(false)
  }

  const handleReset = () => {
    setSettings(DEFAULT_ACCESSIBILITY_SETTINGS)
    setSavedMessage(false)
  }

  const textSizeOptions = [
    { value: 'sm', label: 'Small', description: 'Compact text size' },
    { value: 'md', label: 'Medium', description: 'Standard text size' },
    { value: 'lg', label: 'Large', description: 'Larger, easier to read' },
    { value: 'xl', label: 'Extra Large', description: 'Maximum text size' }
  ] as const

  const getTextSizePreview = (size: string) => {
    switch (size) {
      case 'sm': return 'text-sm'
      case 'md': return 'text-base'
      case 'lg': return 'text-lg'
      case 'xl': return 'text-xl'
      default: return 'text-base'
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Introduction */}
      <Card className="bg-gradient-to-r from-blue-50 to-teal-50 border-blue-200">
        <CardHeader>
          <CardTitle className="text-2xl flex items-center gap-2">
            <Settings className="h-6 w-6 text-blue-600" />
            Accessibility Settings
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-lg text-gray-700 mb-4">
            Customize the app to make it more comfortable for you to use. 
            All changes take effect immediately and are saved automatically.
          </p>
          {savedMessage && (
            <div className="flex items-center gap-2 p-3 bg-green-100 rounded-lg">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <span className="text-green-800 font-medium">Settings saved successfully!</span>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Text Size */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2">
            <Type className="h-5 w-5" />
            Text Size
          </CardTitle>
          <p className="text-gray-600">Make text larger or smaller for easier reading</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {textSizeOptions.map((option) => (
              <Button
                key={option.value}
                variant={settings.textSize === option.value ? 'default' : 'outline'}
                onClick={() => updateSetting('textSize', option.value)}
                className="h-auto p-4 flex flex-col items-center text-center"
              >
                <span className={`mb-2 font-semibold ${getTextSizePreview(option.value)}`}>
                  {option.label}
                </span>
                <span className="text-xs text-gray-600">
                  {option.description}
                </span>
              </Button>
            ))}
          </div>

          <div className="p-4 bg-gray-50 rounded-lg">
            <h4 className="font-medium mb-2">Preview:</h4>
            <p className={`${getTextSizePreview(settings.textSize)} leading-relaxed`}>
              This is how text will look with your selected size. The quick brown fox jumps over the lazy dog.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Visual Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2">
            <Eye className="h-5 w-5" />
            Visual Settings
          </CardTitle>
          <p className="text-gray-600">Adjust colors and motion for better visibility</p>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* High Contrast */}
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div className="flex-1">
              <h4 className="font-semibold mb-1">High Contrast Mode</h4>
              <p className="text-sm text-gray-600">
                Use black and white colors for better visibility
              </p>
            </div>
            <Button
              variant={settings.highContrast ? 'default' : 'outline'}
              onClick={() => updateSetting('highContrast', !settings.highContrast)}
            >
              {settings.highContrast ? 'On' : 'Off'}
            </Button>
          </div>

          {/* Reduced Motion */}
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div className="flex-1">
              <h4 className="font-semibold mb-1">Reduce Motion</h4>
              <p className="text-sm text-gray-600">
                Turn off animations and transitions that might be distracting
              </p>
            </div>
            <Button
              variant={settings.reducedMotion ? 'default' : 'outline'}
              onClick={() => updateSetting('reducedMotion', !settings.reducedMotion)}
            >
              {settings.reducedMotion ? 'On' : 'Off'}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Audio Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2">
            <Volume2 className="h-5 w-5" />
            Audio Settings
          </CardTitle>
          <p className="text-gray-600">Control how the app uses voice features</p>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div className="flex-1">
              <h4 className="font-semibold mb-1">Auto-Read Responses</h4>
              <p className="text-sm text-gray-600">
                Automatically read responses aloud when they appear
              </p>
            </div>
            <Button
              variant={settings.voiceAutoplay ? 'default' : 'outline'}
              onClick={() => updateSetting('voiceAutoplay', !settings.voiceAutoplay)}
            >
              {settings.voiceAutoplay ? 'On' : 'Off'}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Current Settings Summary */}
      <Card className="bg-gray-50">
        <CardHeader>
          <CardTitle className="text-xl">Current Settings</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-center justify-between">
              <span>Text Size:</span>
              <Badge variant="outline">
                {textSizeOptions.find(opt => opt.value === settings.textSize)?.label}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>High Contrast:</span>
              <Badge variant={settings.highContrast ? 'default' : 'outline'}>
                {settings.highContrast ? 'On' : 'Off'}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>Reduced Motion:</span>
              <Badge variant={settings.reducedMotion ? 'default' : 'outline'}>
                {settings.reducedMotion ? 'On' : 'Off'}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>Auto-Read:</span>
              <Badge variant={settings.voiceAutoplay ? 'default' : 'outline'}>
                {settings.voiceAutoplay ? 'On' : 'Off'}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Button
          onClick={handleSave}
          disabled={isSaving}
          size="lg"
          className="bg-blue-600 hover:bg-blue-700"
        >
          {isSaving ? (
            'Saving...'
          ) : (
            <>
              <Save className="h-5 w-5 mr-2" />
              Save Settings
            </>
          )}
        </Button>
        
        <Button
          variant="outline"
          onClick={handleReset}
          size="lg"
        >
          <RotateCcw className="h-5 w-5 mr-2" />
          Reset to Defaults
        </Button>
      </div>

      {/* Help Text */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-6 text-center">
          <div className="flex items-start gap-3">
            <Zap className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
            <div className="text-left">
              <h4 className="font-semibold text-blue-900 mb-2">Settings Tips</h4>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Changes take effect immediately so you can test them</li>
                <li>• Settings are saved in your browser and remembered for next time</li>
                <li>• If text becomes too large or small, use the reset button</li>
                <li>• High contrast mode helps if you have trouble seeing colors</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}