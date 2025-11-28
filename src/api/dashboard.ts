import { dashboardHighlights } from '@/data/site-content'

export type DashboardMetrics = typeof dashboardHighlights & {
  trend: Array<{ label: string; positive: number; negative: number }>
}

const trendData: DashboardMetrics['trend'] = [
  { label: 'Week 1', positive: 46, negative: 6 },
  { label: 'Week 2', positive: 58, negative: 4 },
  { label: 'Week 3', positive: 63, negative: 3 },
  { label: 'Week 4', positive: 69, negative: 2 },
]

export const fetchDashboardMetrics = async (): Promise<DashboardMetrics> => {
  await new Promise((resolve) => setTimeout(resolve, 550))

  return {
    ...dashboardHighlights,
    trend: trendData,
  }
}
