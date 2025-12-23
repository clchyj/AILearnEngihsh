import OpenAI from 'openai'
import { Conversation, DialogueLine } from '@/types'

const openai = new OpenAI({
  apiKey: process.env.NEXT_PUBLIC_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true
})

export async function generateConversation(topic: string): Promise<Conversation> {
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
      model: "gpt-3.5-turbo",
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
      temperature: 0.7,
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