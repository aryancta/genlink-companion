# GenLink Companion

> A senior-friendly AI tech coach for simple guidance, scam checks, and confidence

## Overview

GenLink Companion is a comprehensive web application designed specifically for senior citizens to help them navigate modern technology safely and confidently. It combines AI-powered guidance, scam detection, interactive practice scenarios, and accessibility-first design principles.

### Key Features

- **🎓 AI Tech Coach**: Step-by-step guidance for common tasks like texting, video calls, and using AI tools
- **🛡️ Scam Detection**: Real-time analysis of messages to identify potential scams with clear explanations
- **🎯 Practice Mode**: Safe, guided simulations to build confidence without risk
- **🧠 Educational Quiz**: Interactive scam awareness training with immediate feedback
- **👥 Staff Helper Mode**: Tools and resources for senior center volunteers and staff
- **♿ Accessibility First**: Large text, high contrast, voice input/output, and reduced motion options
- **🔒 Privacy Focused**: No accounts required, minimal data collection, everything runs locally

## Demo & Screenshots

[Screenshots would be placed here in a real deployment]

- Landing page with clear value proposition
- Main dashboard with large, senior-friendly buttons
- Voice-enabled coaching interface
- Scam checker with highlighted suspicious phrases
- Practice scenarios with step-by-step guidance
- Accessibility settings panel

## Technology Stack

### Frontend
- **Next.js 14+** with App Router for modern React development
- **TypeScript** for type safety and better developer experience
- **Tailwind CSS** for responsive, accessible design
- **shadcn/ui** for consistent, customizable UI components
- **Framer Motion** for smooth, optional animations
- **Lucide React** for crisp, scalable icons

### Backend & Data
- **SQLite** with **Prisma ORM** for simple, file-based data storage
- **Next.js API Routes** for serverless backend functionality
- **Zod** for runtime type validation
- **React Hook Form** for accessible form handling

### Accessibility & Voice
- **Web Speech API** for voice recognition and synthesis
- **WCAG 2.1 AA** compliance throughout
- **High contrast mode** and **reduced motion** support
- **Keyboard navigation** and **screen reader** optimization

### Deployment
- **Docker** for containerized deployment
- **Standalone mode** for edge computing compatibility
- **Health checks** and **graceful error handling**

## Quick Start

### Option 1: Docker (Recommended)

```bash
# Build and run the container
docker build -t genlink-companion .
docker run -p 3000:3000 genlink-companion

# Access the application
open http://localhost:3000
```

### Option 2: Local Development

```bash
# Clone and setup
git clone <repository-url>
cd genlink-companion

# Install dependencies
npm install

# Setup database
npm run db:push
npm run db:seed

# Start development server
npm run dev

# Access at http://localhost:3000
```

## Project Structure

```
genlink-companion/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── page.tsx           # Landing page
│   │   ├── layout.tsx         # Root layout
│   │   ├── app/               # Main application
│   │   │   ├── page.tsx       # Dashboard
│   │   │   ├── coach/         # AI tech coach
│   │   │   ├── scam-check/    # Scam detector
│   │   │   ├── practice/      # Practice mode
│   │   │   ├── quiz/          # Educational quiz
│   │   │   ├── staff/         # Staff helper mode
│   │   │   ├── settings/      # Accessibility settings
│   │   │   └── about/         # About & privacy
│   │   └── api/               # Backend API routes
│   ├── components/            # Reusable UI components
│   ├── hooks/                 # Custom React hooks
│   ├── lib/                   # Core utilities and business logic
│   └── types/                 # TypeScript type definitions
├── prisma/                    # Database schema and migrations
├── docker/                    # Docker configuration
└── public/                    # Static assets
```

## Core Features

### 1. AI Tech Coach (`/app/coach`)
- Natural language question processing
- Step-by-step instructions in plain English
- Voice input and audio responses
- Preset topics for common questions
- Safety notes and follow-up suggestions

### 2. Scam Detector (`/app/scam-check`)
- Heuristic-based scam analysis
- Risk assessment with clear explanations
- Highlighted suspicious phrases
- Recommended safety actions
- Example scam scenarios for learning

### 3. Practice Mode (`/app/practice`)
- Guided, risk-free simulations
- Progressive skill building
- Confidence badges and progress tracking
- Hint system with gentle guidance

### 4. Educational Quiz (`/app/quiz`)
- Interactive scam awareness training
- Immediate feedback with explanations
- Progress tracking and concept reinforcement
- Encouraging, non-judgmental approach

### 5. Staff Helper Mode (`/app/staff`)
- Quick reference materials for volunteers
- Demo scenarios for group teaching
- Common scam examples with talking points
- Workshop tips and best practices

## Accessibility Features

GenLink Companion is built with accessibility as a core requirement, not an afterthought:

### Visual Accessibility
- **Scalable text sizes**: From standard to extra-large
- **High contrast mode**: Black and white color scheme
- **Large touch targets**: Minimum 44px for easy tapping
- **Clear focus indicators**: Visible keyboard navigation
- **Consistent layout**: Predictable navigation patterns

### Motor Accessibility
- **Large buttons**: Generous click/tap areas
- **Reduced motion**: Optional animation disabling
- **Voice input**: Hands-free interaction
- **Keyboard navigation**: Full functionality without mouse

### Cognitive Accessibility
- **Plain language**: No technical jargon
- **Clear structure**: Logical information hierarchy
- **Patient pacing**: No time pressure or rushed interactions
- **Error prevention**: Confirmation steps and undo options
- **Contextual help**: Hints and explanations throughout

### Hearing Accessibility
- **Visual feedback**: All audio has visual equivalents
- **Text alternatives**: Captions and transcripts
- **Adjustable speech**: Controllable voice output

## API Documentation

### Core Endpoints

```typescript
// Health check
GET /api/health
Response: { status: 'ok', timestamp: string }

// Get coach topics
GET /api/topics?category=texting
Response: { topics: CoachTopic[] }

// Generate guidance
POST /api/coach
Body: { question: string, simplify: boolean }
Response: { answer: string, steps: string[], safetyNotes: string[] }

// Analyze message for scams
POST /api/scam-check
Body: { message: string, sourceType: 'text'|'email' }
Response: { riskLevel: string, reasons: string[], explanation: string }

// Get practice scenarios
GET /api/practice-scenarios
Response: { scenarios: PracticeScenario[] }

// Submit quiz answers
POST /api/quiz/score
Body: { answers: Array<{questionId: string, selectedIndex: number}> }
Response: { score: number, total: number, summary: string }

// Save accessibility settings
POST /api/settings
Body: { textSize: string, highContrast: boolean, ... }
Response: { success: boolean }
```

## Data Models

The application uses a simple SQLite database with the following key models:

- **AccessibilitySettings**: User preferences for text size, contrast, motion, etc.
- **CoachTopic**: Preset questions and answers for the tech coach
- **ScamAnalysis**: Analyzed messages with risk assessments (optional storage)
- **PracticeScenario**: Guided learning scenarios with steps and tips
- **QuizQuestion**: Educational questions with multiple choice answers

## Security & Privacy

### Data Protection
- **No personal data collection**: No names, emails, or identifying information
- **Local storage**: Settings saved in browser, not on servers
- **No user accounts**: Immediate access without registration
- **Optional analytics**: Only anonymous usage patterns

### Scam Detection
- **Client-side analysis**: Messages processed locally when possible
- **Heuristic approach**: Rule-based detection, not cloud AI
- **Educational focus**: Explains *why* something is suspicious
- **Safe examples**: Uses clearly fictional scenarios for teaching

### Browser Security
- **HTTPS only**: Encrypted connections in production
- **CSP headers**: Content Security Policy protection
- **Input validation**: All user input sanitized and validated
- **Error handling**: Graceful failures without data exposure

## Deployment Options

### Senior Centers & Organizations

1. **Local Network Deployment**
   ```bash
   docker run -p 80:3000 genlink-companion
   # Access via http://senior-center-computer.local
   ```

2. **Offline-Capable Setup**
   - All functionality works without internet after initial load
   - Voice features require browser support
   - Database runs locally (SQLite)

3. **Multi-Device Access**
   - Responsive design works on tablets, phones, computers
   - Settings sync via QR codes or simple export/import
   - No cross-device data requirements

### Cloud Deployment

1. **Docker Container Platforms**
   - Compatible with Railway, Render, Fly.io
   - Includes health checks and graceful shutdowns
   - SQLite database persists via volumes

2. **Serverless Platforms**
   - Vercel, Netlify with edge database
   - Auto-scaling for peak usage
   - Global CDN for fast loading

## Development

### Getting Started

```bash
# Setup development environment
npm install
npm run db:push
npm run db:seed
npm run dev

# Run tests (when available)
npm run test

# Build for production
npm run build
npm start
```

### Key Development Principles

1. **Senior-First Design**: Every decision prioritizes senior user experience
2. **Progressive Enhancement**: Core functionality works without JavaScript
3. **Accessibility by Default**: WCAG compliance built-in, not added later
4. **Privacy by Design**: Minimal data collection, maximum user control
5. **Error Tolerance**: Graceful handling of all failure modes

### Contributing Guidelines

- Follow existing code patterns and accessibility standards
- Test with actual seniors when possible
- Prioritize clarity over cleverness in both code and UI
- Ensure all text is readable at 18pt minimum
- Maintain keyboard navigation for all interactive elements

## License & Credits

### Project Information
- **Created by**: Aryan Choudhary (aryancta@gmail.com)
- **Purpose**: Hackathon demonstration project
- **License**: [License would be specified here]

### Acknowledgments
- Senior center volunteers and staff who provided feedback
- Accessibility experts who guided design decisions
- Open source community for excellent tools and libraries

### Third-Party Libraries
- [Full license and attribution list would be included here]

## Support & Feedback

For questions, suggestions, or deployment assistance:

- **Email**: aryancta@gmail.com
- **Issues**: [GitHub issues link would go here]
- **Documentation**: [Additional docs link would go here]

---

**Built with ❤️ for senior citizens everywhere**

*Making technology accessible, safe, and confidence-building for the generations who built our world.*
>>>>>>> genlink-clean
