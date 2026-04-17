import { CoachResponse } from '@/types'

interface TaskGuide {
  task: string
  steps: string[]
  safetyNotes: string[]
  keywords: string[]
}

const TASK_GUIDES: TaskGuide[] = [
  {
    task: 'send photo text',
    keywords: ['photo', 'picture', 'text', 'send', 'attach', 'image'],
    steps: [
      'Open your text messaging app',
      'Start a new message or open an existing chat',
      'Look for a camera icon or plus (+) button',
      'Tap the camera or photo option',
      'Choose a photo from your gallery or take a new one',
      'Add a message if you want',
      'Tap Send'
    ],
    safetyNotes: [
      'Only send photos to people you trust',
      'Check that you\'re sending to the right person before hitting send'
    ]
  },
  {
    task: 'join video call',
    keywords: ['video call', 'zoom', 'facetime', 'skype', 'meet', 'join', 'meeting'],
    steps: [
      'Look for the meeting link in your email, text, or calendar',
      'Tap or click the link',
      'Choose "Join from Browser" if you don\'t have the app',
      'Allow camera and microphone when asked',
      'Enter your name when prompted',
      'Tap "Join Meeting" or "Join Call"'
    ],
    safetyNotes: [
      'Only join video calls from people you know',
      'You can turn off your camera if you prefer',
      'You can mute yourself when not speaking'
    ]
  },
  {
    task: 'reply email',
    keywords: ['email', 'reply', 'respond', 'answer', 'send back'],
    steps: [
      'Open the email you want to reply to',
      'Look for the Reply button (usually an arrow pointing left)',
      'Tap Reply',
      'Type your message in the text box',
      'Double-check you\'re replying to the right person',
      'Tap Send'
    ],
    safetyNotes: [
      'Be careful not to Reply All unless everyone needs to see your response',
      'Double-check the email address before sending'
    ]
  },
  {
    task: 'use chatgpt safely',
    keywords: ['chatgpt', 'ai', 'chat', 'artificial intelligence', 'ask questions'],
    steps: [
      'Go to chat.openai.com or open the ChatGPT app',
      'Type your question in the text box at the bottom',
      'Press Enter or tap the send button',
      'Read the response carefully',
      'Ask follow-up questions if needed',
      'Remember to fact-check important information'
    ],
    safetyNotes: [
      'Never share passwords, Social Security numbers, or banking information',
      'Don\'t rely on ChatGPT for medical or legal advice',
      'Always double-check important facts with other sources',
      'Remember that AI can make mistakes'
    ]
  },
  {
    task: 'browse internet safely',
    keywords: ['internet', 'web', 'browser', 'website', 'search', 'google', 'navigate'],
    steps: [
      'Open your web browser (Safari, Chrome, Firefox, etc.)',
      'Type the website address in the address bar at the top',
      'Press Enter or tap Go',
      'Look for the lock icon to make sure the site is secure',
      'Use the back arrow to return to previous pages',
      'Close tabs by tapping the X when you\'re done'
    ],
    safetyNotes: [
      'Look for "https://" and a lock icon for secure websites',
      'Avoid clicking on pop-up ads',
      'Don\'t download anything unless you\'re sure it\'s safe',
      'Log out of important accounts when finished'
    ]
  },
  {
    task: 'make text bigger',
    keywords: ['text size', 'font', 'bigger', 'larger', 'zoom', 'magnify', 'reading'],
    steps: [
      'Go to your device Settings',
      'Look for "Display" or "Accessibility"',
      'Find "Text Size" or "Font Size"',
      'Move the slider to make text larger',
      'Test the new size in different apps',
      'Adjust until it\'s comfortable to read'
    ],
    safetyNotes: [
      'Larger text is easier on your eyes',
      'You can always change it back if it\'s too big'
    ]
  }
]

export function generateCoachResponse(question: string, simplify: boolean = false): CoachResponse {
  const lowerQuestion = question.toLowerCase()
  
  // Find matching task guide
  const matchingGuide = TASK_GUIDES.find(guide => 
    guide.keywords.some(keyword => lowerQuestion.includes(keyword))
  )

  if (matchingGuide) {
    const steps = simplify ? simplifySteps(matchingGuide.steps) : matchingGuide.steps
    const answer = formatAnswer(matchingGuide.task, steps, simplify)
    
    return {
      answer,
      steps,
      safetyNotes: matchingGuide.safetyNotes,
      followUpQuestions: generateFollowUpQuestions(matchingGuide.task)
    }
  }

  // General response for unmatched questions
  return {
    answer: simplify 
      ? 'I\'m not sure about that specific task. Try asking about sending texts, making calls, or using the internet.'
      : 'I\'m not sure about that specific task, but I can help with common phone and computer tasks like sending texts, making video calls, replying to emails, or browsing the internet safely.',
    steps: [
      'Ask me about specific tasks like "send a photo" or "join video call"',
      'I can also help with internet safety and using apps'
    ],
    safetyNotes: [
      'When in doubt, ask a family member or friend for help',
      'Never share personal information unless you\'re certain it\'s safe'
    ],
    followUpQuestions: [
      'How do I send a text message?',
      'How do I join a video call?',
      'How do I reply to an email?'
    ]
  }
}

function simplifySteps(steps: string[]): string[] {
  return steps.map(step => {
    // Make steps shorter and simpler
    return step
      .replace('Look for', 'Find')
      .replace('Navigate to', 'Go to')
      .replace('Tap or click', 'Tap')
      .replace('Press Enter or tap', 'Tap')
      .split('.')[0] // Take only the first sentence
  })
}

function formatAnswer(task: string, steps: string[], simplify: boolean): string {
  const intro = simplify 
    ? `Here's how to ${task}:`
    : `Here are the steps to ${task}:`
    
  return `${intro}\n\n${steps.map((step, index) => `${index + 1}. ${step}`).join('\n')}`
}

function generateFollowUpQuestions(task: string): string[] {
  const commonFollowUps = [
    'How do I make the text bigger on my phone?',
    'What should I do if I get a suspicious message?',
    'How do I know if a website is safe?'
  ]

  // Task-specific follow-ups
  const taskFollowUps: Record<string, string[]> = {
    'send photo text': [
      'How do I take a better photo?',
      'How do I delete a photo from my phone?'
    ],
    'join video call': [
      'How do I turn off my camera in a video call?',
      'What if I can\'t hear people on the call?'
    ],
    'reply email': [
      'How do I forward an email?',
      'How do I know if an email is spam?'
    ],
    'use chatgpt safely': [
      'What questions should I not ask ChatGPT?',
      'How do I know if ChatGPT\'s answer is correct?'
    ]
  }

  return [...(taskFollowUps[task] || []), ...commonFollowUps.slice(0, 2)]
}