export interface DialogueLine {
  speaker: 'A' | 'B'
  english: string
  chinese: string
  keyWords: Array<{
    word: string
    phonetic: string
    chinese: string
  }>
}

export interface Conversation {
  id: string
  topic: string
  dialogue: DialogueLine[]
  createdAt: string
  isFavorite: boolean
}

export interface AIConfig {
  apiKey: string
  baseURL?: string
  model: string
  temperature: number
  maxTokens: number
}

export type AIModel = 'gpt-3.5-turbo' | 'gpt-4' | 'gpt-4-turbo-preview' | 'claude-3' | 'custom'

export const AI_MODELS = {
  'gpt-3.5-turbo': { name: 'GPT-3.5 Turbo', provider: 'OpenAI', maxTokens: 4096 },
  'gpt-4': { name: 'GPT-4', provider: 'OpenAI', maxTokens: 8192 },
  'gpt-4-turbo-preview': { name: 'GPT-4 Turbo', provider: 'OpenAI', maxTokens: 128000 },
  'claude-3': { name: 'Claude 3', provider: 'Anthropic', maxTokens: 100000 },
  'custom': { name: 'Custom Model', provider: 'Custom', maxTokens: 4096 }
}