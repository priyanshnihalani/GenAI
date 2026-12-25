import z from "zod"

export const MessageSchema = z.object({
  id: z.string(),
  role: z.enum(['user', 'assistant']),
  content: z.string(),
  timestamp: z.string(),
  ui: z.optional(
    z.object({
      type: z.enum(['bar','pie','line','area']) ,
      data: z.array(z.any())
    })
  )
})


export type Message = {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: string
  ui?: {
    type: 'bar' | 'pie' | 'line' | 'area' | string
    data: any[]
  }
}
