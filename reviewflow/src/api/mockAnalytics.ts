export type AnalyticsSnapshot = {
  totalReviews: number
  positiveRate: number
  unresolvedTickets: number
  responseTime: string
  languagesUsed: string[]
  topChannels: { name: string; conversion: number }[]
}

const BASE_SNAPSHOT: AnalyticsSnapshot = {
  totalReviews: 1248,
  positiveRate: 0.92,
  unresolvedTickets: 4,
  responseTime: '1h 12m',
  languagesUsed: ['English', 'Hindi', 'Tamil', 'Kannada'],
  topChannels: [
    { name: 'Post-visit automation', conversion: 68 },
    { name: 'WhatsApp quick add', conversion: 54 },
    { name: 'CSV import', conversion: 31 },
  ],
}

export async function fetchAnalyticsSnapshot(): Promise<AnalyticsSnapshot> {
  await new Promise((resolve) => setTimeout(resolve, 600))
  const randomBoost = Math.round(Math.random() * 25)
  return {
    ...BASE_SNAPSHOT,
    totalReviews: BASE_SNAPSHOT.totalReviews + randomBoost,
    positiveRate: Math.min(0.97, BASE_SNAPSHOT.positiveRate + randomBoost / 1000),
  }
}
