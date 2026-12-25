export interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: string
  ui?: {
    type: 'bar' | 'pie' | 'line' | 'area' | string
    data: any[]
  }
}

export interface Capability {
  title: string
  desc: string
}
