import { VoiceState } from '@/types'

export class VoiceManager {
  private recognition: SpeechRecognition | null = null
  private synthesis: SpeechSynthesis | null = null
  private onStateChange: (state: VoiceState) => void
  private state: VoiceState

  constructor(onStateChange: (state: VoiceState) => void) {
    this.onStateChange = onStateChange
    this.state = {
      isListening: false,
      isSupported: this.checkSupport(),
      isSpeaking: false
    }
    
    if (typeof window !== 'undefined') {
      this.synthesis = window.speechSynthesis
      this.initializeRecognition()
    }
  }

  private checkSupport(): boolean {
    if (typeof window === 'undefined') return false
    
    const hasRecognition = 'SpeechRecognition' in window || 'webkitSpeechRecognition' in window
    const hasSynthesis = 'speechSynthesis' in window
    
    return hasRecognition && hasSynthesis
  }

  private initializeRecognition() {
    if (!this.state.isSupported || typeof window === 'undefined') return

    const SpeechRecognitionClass = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
    if (!SpeechRecognitionClass) return

    this.recognition = new SpeechRecognitionClass()
    if (this.recognition) {
      this.recognition.continuous = false
      this.recognition.interimResults = false
      this.recognition.lang = 'en-US'

      this.recognition.onstart = () => {
        this.updateState({ isListening: true, error: undefined })
      }

      this.recognition.onend = () => {
        this.updateState({ isListening: false })
      }

      this.recognition.onerror = (event) => {
        this.updateState({ 
          isListening: false, 
          error: `Voice recognition error: ${event.error}` 
        })
      }
    }
  }

  private updateState(updates: Partial<VoiceState>) {
    this.state = { ...this.state, ...updates }
    this.onStateChange(this.state)
  }

  public startListening(): Promise<string> {
    return new Promise((resolve, reject) => {
      if (!this.recognition || !this.state.isSupported) {
        reject(new Error('Voice recognition not supported'))
        return
      }

      if (this.state.isListening) {
        reject(new Error('Already listening'))
        return
      }

      this.recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript
        resolve(transcript)
      }

      this.recognition.onerror = (event) => {
        reject(new Error(event.error))
      }

      try {
        this.recognition.start()
      } catch (error) {
        reject(error)
      }
    })
  }

  public stopListening() {
    if (this.recognition && this.state.isListening) {
      this.recognition.stop()
    }
  }

  public speak(text: string, options: { rate?: number; pitch?: number; volume?: number } = {}): Promise<void> {
    return new Promise((resolve, reject) => {
      if (!this.synthesis || !this.state.isSupported) {
        reject(new Error('Speech synthesis not supported'))
        return
      }

      // Cancel any ongoing speech
      this.synthesis.cancel()

      const utterance = new SpeechSynthesisUtterance(text)
      utterance.rate = options.rate || 0.9 // Slightly slower for seniors
      utterance.pitch = options.pitch || 1
      utterance.volume = options.volume || 1

      utterance.onstart = () => {
        this.updateState({ isSpeaking: true })
      }

      utterance.onend = () => {
        this.updateState({ isSpeaking: false })
        resolve()
      }

      utterance.onerror = (event) => {
        this.updateState({ isSpeaking: false })
        reject(new Error(`Speech synthesis error: ${event.error}`))
      }

      this.synthesis.speak(utterance)
    })
  }

  public stopSpeaking() {
    if (this.synthesis) {
      this.synthesis.cancel()
      this.updateState({ isSpeaking: false })
    }
  }

  public getState(): VoiceState {
    return { ...this.state }
  }

  public isSupported(): boolean {
    return this.state.isSupported
  }
}

// Utility functions for components
export function createVoiceManager(onStateChange: (state: VoiceState) => void): VoiceManager {
  return new VoiceManager(onStateChange)
}

export function getVoiceErrorMessage(error: string): string {
  switch (error) {
    case 'not-allowed':
      return 'Microphone access was denied. Please allow microphone access in your browser settings.'
    case 'no-speech':
      return 'No speech was detected. Please try again and speak clearly.'
    case 'audio-capture':
      return 'No microphone was found. Please check that a microphone is connected.'
    case 'network':
      return 'Network error occurred. Please check your internet connection.'
    case 'aborted':
      return 'Voice input was cancelled.'
    default:
      return 'An error occurred with voice recognition. Please try typing your question instead.'
  }
}