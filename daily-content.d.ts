type DecaDailyQuestion = {
  prompt: string
  answer: string
  distractors: string[]
  explanation: string
}

type DecaDailyContent = {
  title: string
  detail: string
  roadmap: string[]
  briefing: string[]
  chartTitle: string
  chartNote: string
  unit: string
  graph: { label: string; value: number }[]
  quiz: DecaDailyQuestion[]
  conclusion: string
}

type DecaClusterCourse = {
  name: string
  detail: string
  key: string
  days: (DecaDailyContent & { visualAids?: { title: string; type: string; items: string[] }[] })[]
}

declare global {
  interface Window {
    decaDailyContent: DecaDailyContent[]
    decaClusterCourses: Record<string, DecaClusterCourse>
  }
}

export {}
