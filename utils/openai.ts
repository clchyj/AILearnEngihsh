import OpenAI from 'openai'
import { Conversation, DialogueLine, getAIConfig } from '@/types'
import { getAIConfig as getConfig } from './ai-config'

async function createAIClient() {
  const config = getConfig()
  
  if (!config.apiKey) {
    throw new Error('API Key is required. Please configure it in settings.')
  }

  const clientConfig: any = {
    apiKey: config.apiKey,
    dangerouslyAllowBrowser: true
  }

  if (config.baseURL && config.baseURL !== 'https://api.openai.com/v1') {
    clientConfig.baseURL = config.baseURL
  }

  return new OpenAI(clientConfig)
}

export async function generateConversation(topic: string): Promise<Conversation> {
  const config = getConfig()
  const openai = await createAIClient()

  const prompt = `Generate a natural English conversation about "${topic}" between two people (A and B). 
  The conversation should have 6-8 lines total.
  For each line, provide:
  - The English text
  - The Chinese translation
  - 2-3 key vocabulary words with:
    - The word itself
    - Phonetic transcription (IPA)
    - Chinese meaning
  
  Format as JSON:
  {
    "dialogue": [
      {
        "speaker": "A",
        "english": "...",
        "chinese": "...",
        "keyWords": [
          {
            "word": "...",
            "phonetic": "...",
            "chinese": "..."
          }
        ]
      }
    ]
  }`

  try {
    const response = await openai.chat.completions.create({
      model: config.model,
      messages: [
        {
          role: "system",
          content: "You are an English language teaching assistant. Generate natural, educational conversations with accurate translations and vocabulary analysis."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: config.temperature,
      max_tokens: config.maxTokens,
    })

    const content = response.choices[0]?.message?.content
    if (!content) {
      throw new Error('No content generated')
    }

    const parsed = JSON.parse(content)
    
    return {
      id: Date.now().toString(),
      topic,
      dialogue: parsed.dialogue,
      createdAt: new Date().toISOString(),
      isFavorite: false
    }
  } catch (error) {
    console.error('Error generating conversation:', error)
    throw error
  }
}

export async function analyzeWords(sentence: string): Promise<any[]> {
  const config = getConfig()
  const openai = await createAIClient()

  try {
    const response = await openai.chat.completions.create({
      model: config.model,
      messages: [
        {
          role: 'system',
          content: 'Extract the important vocabulary words from the given English sentence and provide detailed analysis for each word including phonetic transcription, Chinese meaning, English definition, and an example sentence. Return as JSON array.'
        },
        {
          role: 'user',
          content: `Analyze this sentence: "${sentence}"`
        }
      ],
      temperature: 0.3,
      max_tokens: config.maxTokens,
    })

    const content = response.choices[0]?.message?.content
    if (content) {
      return JSON.parse(content)
    }
    return []
  } catch (error) {
    console.error('Error analyzing words:', error)
    throw error
  }
}