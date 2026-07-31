export type OpeningHourException = {
  id: number
  startDate: string
  endDate: string
  type: "closed" | "open"
  reason: string
  exceptionPeriods: ExceptionPeriod[]
  createdAt: string
  updatedAt: string
}

type ExceptionPeriod = {
  id: number
  start: string
  end: string
  openingHourExceptionId: number
  createdAt: string
  updatedAt: string
}
