'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { VoiceManager, createVoiceManager, getVoiceErrorMessage } from '@/lib/voice'
import { VoiceState } from '@/types'

export function useSpeech() {
  const [voiceState, setVoiceState] = useState<VoiceState>({
    isListening: false,
    isSupported: false,
    isSpeaking: false
  })
  
  const voiceManagerRef = useRef<VoiceManager | null>(null)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      voiceManagerRef.current = createVoiceManager(setVoiceState)
      setVoiceState(voiceManagerRef.current.getState())
    }

    return () => {
      if (voiceManagerRef.current) {
        voiceManagerRef.current.stopListening()
        voiceManagerRef.current.stopSpeaking()
      }
    }
  }, [])

  const startListening = useCallback((): Promise<string> => {
    if (!voiceManagerRef.current) {
      return Promise.reject(new Error('Voice manager not initialized'))
    }
    
    return voiceManagerRef.current.startListening()
  }, [])

  const stopListening = useCallback(() => {
    if (voiceManagerRef.current) {
      voiceManagerRef.current.stopListening()
    }
  }, [])

  const speak = useCallback((text: string, options?: { rate?: number; pitch?: number; volume?: number }): Promise<void> => {
    if (!voiceManagerRef.current) {
      return Promise.reject(new Error('Voice manager not initialized'))
    }
    
    return voiceManagerRef.current.speak(text, options)
  }, [])

  const stopSpeaking = useCallback(() => {
    if (voiceManagerRef.current) {
      voiceManagerRef.current.stopSpeaking()
    }
  }, [])

  const getErrorMessage = useCallback((error: string): string => {
    return getVoiceErrorMessage(error)
  }, [])

  return {
    ...voiceState,
    startListening,
    stopListening,
    speak,
    stopSpeaking,
    getErrorMessage
  }
}