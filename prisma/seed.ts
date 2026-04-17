import { PrismaClient } from '@prisma/client'
import { coachTopics, practiceScenarios, quizQuestions } from '../src/lib/seed-data'

const prisma = new PrismaClient()

async function main() {
  console.log('Starting seed...')

  // Seed coach topics
  for (const topic of coachTopics) {
    await prisma.coachTopic.upsert({
      where: { id: topic.id },
      update: {},
      create: topic
    })
  }

  // Seed practice scenarios
  for (const scenario of practiceScenarios) {
    await prisma.practiceScenario.upsert({
      where: { id: scenario.id },
      update: {},
      create: {
        ...scenario,
        steps: JSON.stringify(scenario.steps),
        tips: JSON.stringify(scenario.tips)
      }
    })
  }

  // Seed quiz questions
  for (const question of quizQuestions) {
    await prisma.quizQuestion.upsert({
      where: { id: question.id },
      update: {},
      create: {
        ...question,
        options: JSON.stringify(question.options)
      }
    })
  }

  console.log('Seed completed successfully')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })