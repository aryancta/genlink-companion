export const coachTopics = [
  {
    id: 'texting-photo',
    title: 'Send a Photo',
    prompt: 'How do I send a photo in a text message?',
    category: 'texting',
    exampleAnswer: 'To send a photo in a text:\n1. Open your messaging app\n2. Start a new message or open an existing conversation\n3. Look for the camera icon or plus (+) button\n4. Tap "Photo" or camera icon\n5. Choose a photo from your gallery or take a new one\n6. Tap "Send"'
  },
  {
    id: 'video-call-join',
    title: 'Join a Video Call',
    prompt: 'How do I join a video call?',
    category: 'video_calls',
    exampleAnswer: 'To join a video call:\n1. Look for the meeting link in your email or text\n2. Tap the link to open it\n3. Choose to "Join from Browser" or "Open App"\n4. Allow camera and microphone when asked\n5. Enter your name when prompted\n6. Tap "Join Meeting"'
  },
  {
    id: 'email-reply',
    title: 'Reply to Email',
    prompt: 'How do I reply to an email?',
    category: 'email',
    exampleAnswer: 'To reply to an email:\n1. Open the email you want to reply to\n2. Tap the "Reply" button (usually an arrow)\n3. Type your response in the text box\n4. Check that you\'re sending to the right person\n5. Tap "Send" when ready'
  },
  {
    id: 'chatgpt-basic',
    title: 'Use ChatGPT Safely',
    prompt: 'How do I use ChatGPT safely?',
    category: 'ai_tools',
    exampleAnswer: 'To use ChatGPT safely:\n1. Never share personal information like passwords or Social Security numbers\n2. Don\'t ask it to make important decisions for you\n3. Always double-check any advice with a trusted source\n4. Remember it can make mistakes\n5. Use it for general questions and learning, not private matters'
  },
  {
    id: 'browser-navigation',
    title: 'Browse the Internet',
    prompt: 'How do I navigate websites safely?',
    category: 'basic_navigation',
    exampleAnswer: 'To browse safely:\n1. Type website addresses in the address bar at the top\n2. Look for "https://" and a lock icon for secure sites\n3. Avoid clicking on pop-ups or suspicious ads\n4. Use the back arrow to return to previous pages\n5. Close tabs by tapping the X when done'
  }
]

export const practiceScenarios = [
  {
    id: 'recognize-scam-text',
    title: 'Spot a Scam Text',
    description: 'Learn to identify warning signs in text messages',
    difficulty: 'easy',
    steps: [
      'Look at this example text message',
      'Notice the urgent language: "Act now or lose access!"',
      'See the suspicious link that doesn\'t match the sender',
      'Observe they\'re asking for personal information',
      'Click "This looks suspicious" to continue'
    ],
    tips: [
      'Real companies rarely ask for passwords via text',
      'Urgent language is often a red flag',
      'Hover over links to see where they really go',
      'When in doubt, contact the company directly'
    ]
  },
  {
    id: 'safe-email-check',
    title: 'Check Email Safety',
    description: 'Practice evaluating if an email is legitimate',
    difficulty: 'medium',
    steps: [
      'Read the email sender address carefully',
      'Look for spelling errors in the message',
      'Check if they\'re asking for money or gift cards',
      'See if they create false urgency',
      'Decide if this email is safe or suspicious'
    ],
    tips: [
      'Legitimate emails use proper spelling and grammar',
      'Be suspicious of unexpected prize notifications',
      'Real companies won\'t ask for gift card payments',
      'Check the sender\'s email address for typos'
    ]
  }
]

export const quizQuestions = [
  {
    id: 'urgent-text',
    prompt: 'You receive this text: "URGENT: Your bank account will be closed in 2 hours! Click here to verify: bit.ly/urgent-bank". What should you do?',
    options: [
      'Click the link immediately to save my account',
      'Delete the text - this looks like a scam',
      'Forward it to my family to ask for help',
      'Call the phone number in the text'
    ],
    correctIndex: 1,
    explanation: 'This is a scam! Banks don\'t send urgent texts with suspicious links. Real banks will contact you through official channels. Delete this message and if worried, call your bank directly.',
    category: 'urgency'
  },
  {
    id: 'prize-email',
    prompt: 'You get an email saying "Congratulations! You\'ve won $10,000! Send us your Social Security number to claim your prize!" What\'s wrong here?',
    options: [
      'Nothing - I should claim my prize',
      'They\'re asking for personal information I shouldn\'t share',
      'I should ask for more details first',
      'I should share it with friends'
    ],
    correctIndex: 1,
    explanation: 'This is a classic scam! Real contests don\'t ask for Social Security numbers via email. Never share personal information like SSN, passwords, or bank details in emails.',
    category: 'phishing'
  },
  {
    id: 'gift-card-request',
    prompt: 'Someone claiming to be your grandchild calls asking you to buy gift cards to help them out of trouble. What should you do?',
    options: [
      'Buy the gift cards right away to help',
      'Hang up and call my grandchild directly',
      'Ask them to prove they are my grandchild',
      'Meet them in person first'
    ],
    correctIndex: 1,
    explanation: 'This is a common "grandparent scam"! Scammers pretend to be family members in trouble. Always hang up and call your actual family member directly to verify.',
    category: 'impersonation'
  }
]

export const staffShortcuts = [
  {
    id: 'common-texting',
    title: 'Texting Help',
    description: 'Quick answers for texting questions',
    topics: [
      'How to send a text message',
      'How to add photos to texts', 
      'How to see who texted you',
      'How to make text bigger'
    ]
  },
  {
    id: 'video-calling',
    title: 'Video Calls',
    description: 'Video call guidance for seniors',
    topics: [
      'Joining a video call',
      'Turning camera on/off',
      'Muting and unmuting',
      'Ending a call safely'
    ]
  },
  {
    id: 'scam-examples',
    title: 'Common Scams',
    description: 'Examples to show in workshops',
    topics: [
      'Fake prize notifications',
      'Urgent bank account texts',
      'Tech support scam calls',
      'Romance scam warning signs'
    ]
  }
]