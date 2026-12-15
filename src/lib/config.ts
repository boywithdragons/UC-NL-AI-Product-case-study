import site from '../content/site.json'

export const config = {
  ...site,
  errorReportEndpoint: import.meta.env.VITE_ERROR_REPORT_ENDPOINT || '',
  enableSimulation: import.meta.env.DEV || import.meta.env.VITE_ENABLE_ERROR_SIMULATION === 'true',
} as const

export type AppId = 'discovery' | 'planner' | 'case-study'

export const apps = {
  discovery: {
    id: 'discovery' as const,
    name: 'Discovery Dashboard',
    shortName: 'Discovery Dashboard',
    url: site.discoveryUrl,
    repo: site.discoveryRepo,
    part: 'PART 1 OF 2',
    question: 'What problems do customers report?',
    description:
      'This dashboard uses Gemini to group customer feedback into recurring problems. Explore the evidence here, then try the 90-day Home Care Planner built for the same case study.',
    ctaLabel: 'Try the 90-day planner',
    ctaTo: '/planner',
  },
  planner: {
    id: 'planner' as const,
    name: 'Home Care Planner',
    shortName: 'Home Care Planner',
    url: site.plannerUrl,
    repo: site.plannerRepo,
    part: 'PART 2 OF 2',
    question: 'What should I plan for after my last service?',
    description:
      'Enter your home details and last service to get a personalised 90-day plan. The planner uses rules to suggest what comes next. Explore the companion dashboard to see how AI was used in customer research.',
    ctaLabel: 'Explore the customer evidence',
    ctaTo: '/discovery',
  },
}
