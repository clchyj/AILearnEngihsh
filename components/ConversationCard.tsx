'use client'

import { useState } from 'react'
import { Conversation } from '@/types'
import { Button } from '@/components/ui/button'
import { Volume2, Star, Languages, Eye, EyeOff } from 'lucide-react'
import WordAnalysis from './WordAnalysis'

interface ConversationCardProps {
  conversation: Conversation
  onSentenceClick: (sentence: string) => void
  onSpeak: (text: string) => void
  onToggleFavorite: () => void
  showTranslation: boolean
  onToggleTranslation: () => void
  selectedSentence: string | null
}

export default function ConversationCard({
  conversation,
  onSentenceClick,
  onSpeak,
  onToggleFavorite,
  showTranslation,
  onToggleTranslation,
  selectedSentence
}: ConversationCardProps) {
  const [expandedWords, setExpandedWords] = useState<string[]>([])

  const toggleWordExpansion = (word: string) => {
    setExpandedWords(prev =>
      prev.includes(word)
        ? prev.filter(w => w !== word)
        : [...prev, word]
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-2xl font-semibold text-gray-800 mb-2">{conversation.topic}</h3>
          <p className="text-sm text-gray-500">
            {new Date(conversation.createdAt).toLocaleString()}
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onToggleTranslation}
            className="flex items-center gap-2"
          >
            {showTranslation ? <EyeOff size={16} /> : <Eye size={16} />}
            Translation
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={onToggleFavorite}
            className={conversation.isFavorite ? 'text-yellow-500' : ''}
          >
            <Star size={16} fill={conversation.isFavorite ? 'currentColor' : 'none'} />
          </Button>
        </div>
      </div>

      <div className="space-y-4">
        {conversation.dialogue.map((line, index) => (
          <div
            key={index}
            className={`p-4 rounded-lg border ${line.speaker === 'A' ? 'bg-blue-50 border-blue-200' : 'bg-green-50 border-green-200'
              }`}
          >
            <div className="flex justify-between items-start mb-2">
              <span className={`font-semibold text-sm ${line.speaker === 'A' ? 'text-blue-700' : 'text-green-700'
                }`}>
                Speaker {line.speaker}
              </span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onSpeak(line.english)}
                className="p-1"
              >
                <Volume2 size={16} />
              </Button>
            </div>
            
            <div
              className={`text-gray-800 mb-2 cursor-pointer hover:text-primary-600 transition-colors ${selectedSentence === line.english ? 'text-primary-600 font-semibold'
                : ''}`}
              onClick={() => onSentenceClick(line.english)}
            >
              {line.english}
            </div>

            {showTranslation && (
              <div className="text-gray-600 text-sm italic border-t pt-2">
                {line.chinese}
              </div>
            )}

            <div className="mt-3 space-y-2">
              {line.keyWords.map((wordObj) => (
                <div key={wordObj.word} className="border rounded p-2 bg-white">
                  <div
                    className="flex justify-between items-center cursor-pointer"
                    onClick={() => toggleWordExpansion(wordObj.word)}
                  >
                    <span className="font-medium text-primary-600">{wordObj.word}</span>
                    <Button variant="ghost" size="sm" className="p-1">
                      {expandedWords.includes(wordObj.word) ? '−' : '+'}
                    </Button>
                  </div>
                  
                  {expandedWords.includes(wordObj.word) && (
                    <div className="mt-2 text-sm text-gray-600">
                      <p><strong>Phonetic:</strong> /{wordObj.phonetic}/</p>
                      <p><strong>Chinese:</strong> {wordObj.chinese}</p>
                      <div className="mt-2 flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => onSpeak(wordObj.word)}
                        >
                          <Volume2 size={14} className="mr-1" />
                          Pronounce
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {selectedSentence && (
        <WordAnalysis
          sentence={selectedSentence}
          onClose={() => onSentenceClick('')}
        />
      )}
    </div>
  )
}