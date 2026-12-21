export interface Count {
  success: boolean
  message: string
  data: Data
}

export interface Data {
  unreadCount: number
}
