'use client'

import * as React from 'react'
import { Button } from '@/components/ui/button'
import { Mic, MicOff, Volume2, VolumeX, Loader2 } from 'lucide-react'
import { useSpeech } from '@/hooks/use-speech'
import { cn } from '@/lib/utils'

interface VoiceButtonProps {
  onTranscript?: (text: string) => void
  onSpeakText?: (text: string) => void
  disabled?: boolean
  className?: string
  size?: 'sm' | 'md' | 'lg'
  variant?: 'default' | 'outline' | 'ghost'
}

export function VoiceButton({ 
  onTranscript, 
  onSpeakText,
  disabled = false,
  className,
  size = 'md',
  variant = 'outline'
}: VoiceButtonProps) {
  const [isListening, setIsListening] = React.useState(false)
  const { isSupported, startListening, stopListening, speak, stopSpeaking, isSpeaking, getErrorMessage } = useSpeech()
  const [error, setError] = React.useState<string | null>(null)

  const handleVoiceInput = async () => {
    if (isListening) {
      stopListening()
      setIsListening(false)
      return
    }

    if (!isSupported) {
      setError('Voice input is not supported in your browser')
      return
    }

    try {
      setIsListening(true)
      setError(null)
      const transcript = await startListening()
      onTranscript?.(transcript)
    } catch (error: any) {
      const errorMessage = getErrorMessage(error.message)
      setError(errorMessage)
    } finally {
      setIsListening(false)
    }
  }

  const handleSpeak = async (text: string) => {
    if (isSpeaking) {
      stopSpeaking()
      return
    }

    if (!text.trim()) {
      setError('No text to speak')
      return
    }

    try {
      setError(null)
      await speak(text)
    } catch (error: any) {
      setError('Could not speak text')
    }
  }

  const sizeClasses = {
    sm: 'h-8 w-8',
    md: 'h-10 w-10',
    lg: 'h-12 w-12'
  }

  const iconSizes = {
    sm: 'h-4 w-4',
    md: 'h-5 w-5', 
    lg: 'h-6 w-6'
  }

  if (!isSupported && typeof window !== 'undefined') {
    return (
      <div className="text-sm text-gray-500 p-2 rounded bg-gray-100">
        Voice features not supported in this browser
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex items-center gap-2">
        {onTranscript && (
          <Button
            variant={variant}
            size="icon"
            onClick={handleVoiceInput}
            disabled={disabled}
            className={cn(
              sizeClasses[size],
              isListening && 'bg-red-500 hover:bg-red-600 text-white animate-pulse',
              className
            )}
            aria-label={isListening ? 'Stop listening' : 'Start voice input'}
          >
            {isListening ? (
              <MicOff className={iconSizes[size]} />
            ) : (
              <Mic className={iconSizes[size]} />
            )}
          </Button>
        )}

        {onSpeakText && (
          <Button
            variant={variant}
            size="icon"
            onClick={() => onSpeakText('')}
            disabled={disabled}
            className={cn(
              sizeClasses[size],
              isSpeaking && 'bg-blue-500 hover:bg-blue-600 text-white',
              className
            )}
            aria-label={isSpeaking ? 'Stop speaking' : 'Read aloud'}
          >
            {isSpeaking ? (
              <VolumeX className={iconSizes[size]} />
            ) : (
              <Volume2 className={iconSizes[size]} />
            )}
          </Button>
        )}
      </div>

      {error && (
        <div className="text-xs text-red-600 max-w-xs text-center">
          {error}
        </div>
      )}

      {isListening && (
        <div className="text-xs text-gray-600 animate-pulse">
          Listening... speak now
        </div>
      )}

      {isSpeaking && (
        <div className="text-xs text-blue-600 animate-pulse">
          Reading aloud...
        </div>
      )}
    </div>
  )
}

interface SpeakButtonProps {
  text: string
  className?: string
  size?: 'sm' | 'lg' | 'default'
  variant?: 'default' | 'outline' | 'ghost'
  children?: React.ReactNode
}

export function SpeakButton({ 
  text, 
  className, 
  size = 'default', 
  variant = 'outline',
  children 
}: SpeakButtonProps) {
  const { speak, stopSpeaking, isSpeaking, isSupported } = useSpeech()
  const [error, setError] = React.useState<string | null>(null)

  const handleSpeak = async () => {
    if (isSpeaking) {
      stopSpeaking()
      return
    }

    if (!text.trim()) {
      return
    }

    try {
      setError(null)
      await speak(text, { rate: 0.9 }) // Slightly slower for seniors
    } catch (error: any) {
      setError('Could not read text')
    }
  }

  if (!isSupported) {
    return null
  }

  return (
    <div className="flex flex-col items-center gap-1">
      <Button
        variant={variant}
        size={size}
        onClick={handleSpeak}
        className={cn(
          isSpeaking && 'bg-blue-500 hover:bg-blue-600 text-white',
          className
        )}
        aria-label={isSpeaking ? 'Stop reading' : 'Read aloud'}
      >
        {isSpeaking ? (
          <>
            <VolumeX className="mr-2 h-4 w-4" />
            Stop Reading
          </>
        ) : (
          <>
            <Volume2 className="mr-2 h-4 w-4" />
            {children || 'Read Aloud'}
          </>
        )}
      </Button>

      {error && (
        <div className="text-xs text-red-600">
          {error}
        </div>
      )}
    </div>
  )
}