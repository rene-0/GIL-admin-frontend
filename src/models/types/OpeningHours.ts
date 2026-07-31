export type OpeningHours = {
  id: number
  enabled: boolean
  name: string
  createdAt: string
  updatedAt: string
  openingPeriods: OpeningPeriod[]
}

type OpeningPeriod = {
  id: number
  openingHourId: number
  start: string
  end: string
  createdAt: string
  updatedAt: string
}
