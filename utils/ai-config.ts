import { AIConfig } from '@/types'

const AI_CONFIG_KEY = 'ai-config'

const DEFAULT_CONFIG: AIConfig = {
  apiKey: '',
  baseURL: 'https://api.openai.com/v1',
  model: 'gpt-3.5-turbo',
  temperature: 0.7,
  maxTokens: 2000
}

export function getAIConfig(): AIConfig {
  if (typeof window === 'undefined') return DEFAULT_CONFIG
  
  try {
    const saved = localStorage.getItem(AI_CONFIG_KEY)
    if (saved) {
      const config = JSON.parse(saved)
      return { ...DEFAULT_CONFIG, ...config }
    }
  } catch (error) {
    console.error('Error loading AI config:', error)
  }
  
  return DEFAULT_CONFIG
}

export function saveAIConfig(config: Partial<AIConfig>): void {
  if (typeof window === 'undefined') return
  
  try {
    const currentConfig = getAIConfig()
    const newConfig = { ...currentConfig, ...config }
    localStorage.setItem(AI_CONFIG_KEY, JSON.stringify(newConfig))
  } catch (error) {
    console.error('Error saving AI config:', error)
  }
}

export function resetAIConfig(): void {
  if (typeof window === 'undefined') return
  
  try {
    localStorage.removeItem(AI_CONFIG_KEY)
  } catch (error) {
    console.error('Error resetting AI config:', error)
  }
}