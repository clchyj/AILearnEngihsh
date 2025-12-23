'use client'

import { useState } from 'react'
import { generateConversation } from '@/utils/openai'
import { saveConversation, getConversations, toggleFavorite } from '@/utils/supabase-client'
import { Conversation } from '@/types'
import ConversationCard from '@/components/ConversationCard'
import TopicInput from '@/components/TopicInput'
import HistoryView from '@/components/HistoryView'
import { Button } from '@/components/ui/button'

export default function Home() {
  const [currentConversation, setCurrentConversation] = useState<Conversation | null>(null)
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [loading, setLoading] = useState(false)
  const [showHistory, setShowHistory] = useState(false)
  const [selectedSentence, setSelectedSentence] = useState<string | null>(null)
  const [showTranslation, setShowTranslation] = useState(false)

  const handleGenerateConversation = async (topic: string) => {
    setLoading(true)
    try {
      const conversation = await generateConversation(topic)
      setCurrentConversation(conversation)
      await saveConversation(conversation)
      const updatedConversations = await getConversations()
      setConversations(updatedConversations)
    } catch (error) {
      console.error('Error generating conversation:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleToggleFavorite = async (conversationId: string) => {
    await toggleFavorite(conversationId)
    const updatedConversations = await getConversations()
    setConversations(updatedConversations)
    if (currentConversation?.id === conversationId) {
      setCurrentConversation({
        ...currentConversation,
        isFavorite: !currentConversation.isFavorite
      })
    }
  }

  const handleSentenceClick = (sentence: string) => {
    setSelectedSentence(sentence)
  }

  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = 'en-US'
      utterance.rate = 0.9
      speechSynthesis.speak(utterance)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">AI English Learning</h1>
          <p className="text-gray-600">Practice English with AI-generated conversations</p>
        </header>

        <div className="flex gap-4 mb-6">
          <Button
            onClick={() => setShowHistory(false)}
            variant={!showHistory ? "default" : "outline"}
          >
            Practice
          </Button>
          <Button
            onClick={() => setShowHistory(true)}
            variant={showHistory ? "default" : "outline"}
          >
            History
          </Button>
        </div>

        {!showHistory ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <TopicInput onSubmit={handleGenerateConversation} loading={loading} />
              
              {currentConversation && (
                <ConversationCard
                  conversation={currentConversation}
                  onSentenceClick={handleSentenceClick}
                  onSpeak={speakText}
                  onToggleFavorite={() => handleToggleFavorite(currentConversation.id)}
                  showTranslation={showTranslation}
                  onToggleTranslation={() => setShowTranslation(!showTranslation)}
                  selectedSentence={selectedSentence}
                />
              )}
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-gray-800">Recent Conversations</h2>
              <div className="space-y-2">
                {conversations.slice(0, 5).map((conv) => (
                  <div
                    key={conv.id}
                    className="p-3 bg-white rounded-lg shadow cursor-pointer hover:shadow-md transition-shadow"
                    onClick={() => {
                      setCurrentConversation(conv)
                      setSelectedSentence(null)
                      setShowTranslation(false)
                    }}
                  >
                    <h3 className="font-medium text-gray-800">{conv.topic}</h3>
                    <p className="text-sm text-gray-500">{new Date(conv.createdAt).toLocaleDateString()}</p>
                    {conv.isFavorite && <span className="text-yellow-500">★</span>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <HistoryView
            conversations={conversations}
            onSelectConversation={(conv) => {
              setCurrentConversation(conv)
              setShowHistory(false)
              setSelectedSentence(null)
              setShowTranslation(false)
            }}
            onToggleFavorite={handleToggleFavorite}
          />
        )}
      </div>
    </main>
  )
}