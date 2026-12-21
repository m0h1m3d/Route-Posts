export interface NotifyRes {
  success: boolean
  message: string
  data: Data
  meta: Meta
}

export interface Data {
  notifications: any[]
}

export interface Meta {
  feedMode: string
  pagination: Pagination
}

export interface Pagination {
  currentPage: number
  limit: number
  total: number
  numberOfPages: number
}
