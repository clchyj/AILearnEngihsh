'use client'

import { useState, useEffect } from 'react'
import OpenAI from 'openai'
import { Button } from '@/components/ui/button'
import { Volume2, X } from 'lucide-react'

interface WordDetail {
  word: string
  phonetic: string
  chinese: string
  definition: string
  example: string
}

interface WordAnalysisProps {
  sentence: string
  onClose: () => void
}

export default function WordAnalysis({ sentence, onClose }: WordAnalysisProps) {
  const [words, setWords] = useState<WordDetail[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    analyzeWords()
  }, [sentence])

  const analyzeWords = async () => {
    setLoading(true)
    try {
      const openai = new OpenAI({
        apiKey: process.env.NEXT_PUBLIC_OPENAI_API_KEY,
        dangerouslyAllowBrowser: true
      })

      const response = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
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
      })

      const content = response.choices[0]?.message?.content
      if (content) {
        const parsed = JSON.parse(content)
        setWords(parsed)
      }
    } catch (error) {
      console.error('Error analyzing words:', error)
    } finally {
      setLoading(false)
    }
  }

  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = 'en-US'
      utterance.rate = 0.8
      speechSynthesis.speak(utterance)
    }
  }

  return (
    <div className="mt-6 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
      <div className="flex justify-between items-center mb-4">
        <h4 className="text-lg font-semibold text-gray-800">Word Analysis</h4>
        <Button variant="ghost" size="sm" onClick={onClose}>
          <X size={20} />
        </Button>
      </div>

      <div className="mb-3">
        <p className="text-sm text-gray-600">Sentence:</p>
        <p className="text-gray-800 font-medium">{sentence}</p>
      </div>

      {loading ? (
        <div className="text-center py-4">Analyzing words...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {words.map((word, index) => (
            <div key={index} className="p-3 bg-white rounded border">
              <div className="flex justify-between items-start mb-2">
                <h5 className="font-semibold text-primary-600 text-lg">{word.word}</h5>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => speakText(word.word)}
                >
                  <Volume2 size={16} />
                </Button>
              </div>
              
              <div className="space-y-1 text-sm">
                <p><strong>Phonetic:</strong> /{word.phonetic}/</p>
                <p><strong>Chinese:</strong> {word.chinese}</p>
                <p><strong>Definition:</strong> {word.definition}</p>
                <p className="italic text-gray-600"><strong>Example:</strong> {word.example}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}