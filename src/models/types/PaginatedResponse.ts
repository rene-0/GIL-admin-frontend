import { Pagination } from "./Pagination"

export type PaginatedResponse<T> = {
  data: T
} & Pagination
