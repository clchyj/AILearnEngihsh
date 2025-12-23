'use client'

import { useState, useEffect } from 'react'
import { generateConversation } from '@/utils/openai'
import { saveConversation, getConversations, toggleFavorite } from '@/utils/supabase-client'
import { Conversation, AIConfig } from '@/types'
import { getAIConfig } from '@/utils/ai-config'
import ConversationCard from '@/components/ConversationCard'
import TopicInput from '@/components/TopicInput'
import HistoryView from '@/components/HistoryView'
import AIConfigComponent from '@/components/AIConfig'
import { Button } from '@/components/ui/button'
import { Settings, AlertCircle } from 'lucide-react'

export default function Home() {
  const [currentConversation, setCurrentConversation] = useState<Conversation | null>(null)
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [loading, setLoading] = useState(false)
  const [showHistory, setShowHistory] = useState(false)
  const [selectedSentence, setSelectedSentence] = useState<string | null>(null)
  const [showTranslation, setShowTranslation] = useState(false)
  const [showAIConfig, setShowAIConfig] = useState(false)
  const [aiConfig, setAIConfig] = useState<AIConfig>(getAIConfig())

  useEffect(() => {
    loadConversations()
  }, [])

  const loadConversations = async () => {
    try {
      const convs = await getConversations()
      setConversations(convs)
    } catch (error) {
      console.error('Error loading conversations:', error)
    }
  }

  const handleGenerateConversation = async (topic: string) => {
    setLoading(true)
    try {
      const conversation = await generateConversation(topic)
      setCurrentConversation(conversation)
      await saveConversation(conversation)
      await loadConversations()
    } catch (error: any) {
      console.error('Error generating conversation:', error)
      if (error.message.includes('API Key is required')) {
        alert('Please configure your AI settings first by clicking the Settings button.')
      } else {
        alert(`Failed to generate conversation: ${error.message}`)
      }
    } finally {
      setLoading(false)
    }
  }

  const handleToggleFavorite = async (conversationId: string) => {
    try {
      await toggleFavorite(conversationId)
      await loadConversations()
      if (currentConversation?.id === conversationId) {
        setCurrentConversation({
          ...currentConversation,
          isFavorite: !currentConversation.isFavorite
        })
      }
    } catch (error) {
      console.error('Error toggling favorite:', error)
    }
  }

  const handleSentenceClick = (sentence: string) => {
    setSelectedSentence(sentence === selectedSentence ? '' : sentence)
  }

  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = 'en-US'
      utterance.rate = 0.9
      speechSynthesis.speak(utterance)
    }
  }

  const handleAIConfigChange = (config: AIConfig) => {
    setAIConfig(config)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-4xl font-bold text-gray-800 mb-2">AI English Learning</h1>
              <p className="text-gray-600">Practice English with AI-generated conversations</p>
            </div>
            <Button
              onClick={() => setShowAIConfig(!showAIConfig)}
              variant={showAIConfig ? "default" : "outline"}
              className="flex items-center gap-2"
            >
              <Settings size={16} />
              AI Settings
            </Button>
          </div>
          
          {!aiConfig.apiKey && !showAIConfig && (
            <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg flex items-center gap-3">
              <AlertCircle size={20} className="text-yellow-600" />
              <p className="text-sm text-yellow-800">
                AI configuration required. Click "AI Settings" to configure your API key and model.
              </p>
            </div>
          )}
        </header>

        {showAIConfig ? (
          <AIConfigComponent
            onClose={() => setShowAIConfig(false)}
            onConfigChange={handleAIConfigChange}
          />
        ) : (
          <>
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
                          setSelectedSentence('')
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
                  setSelectedSentence('')
                  setShowTranslation(false)
                }}
                onToggleFavorite={handleToggleFavorite}
              />
            )}
          </>
        )}
      </div>
    </main>
  )
}