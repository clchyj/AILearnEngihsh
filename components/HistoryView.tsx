'use client'

import { useState } from 'react'
import { Conversation } from '@/types'
import { Button } from '@/components/ui/button'
import { Star, Trash2, Clock } from 'lucide-react'

interface HistoryViewProps {
  conversations: Conversation[]
  onSelectConversation: (conversation: Conversation) => void
  onToggleFavorite: (conversationId: string) => Promise<void>
}

export default function HistoryView({
  conversations,
  onSelectConversation,
  onToggleFavorite
}: HistoryViewProps) {
  const [filter, setFilter] = useState<'all' | 'favorites'>('all')
  const [sortBy, setSortBy] = useState<'date' | 'topic'>('date')

  const filteredConversations = conversations
    .filter(conv => filter === 'all' || conv.isFavorite)
    .sort((a, b) => {
      if (sortBy === 'date') {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      } else {
        return a.topic.localeCompare(b.topic)
      }
    })

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold text-gray-800">Conversation History</h2>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Clock size={16} />
          <span>{filteredConversations.length} conversations</span>
        </div>
      </div>

      <div className="flex gap-4 mb-6">
        <div className="flex gap-2">
          <Button
            variant={filter === 'all' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter('all')}
          >
            All
          </Button>
          <Button
            variant={filter === 'favorites' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter('favorites')}
          >
            Favorites
          </Button>
        </div>

        <div className="flex gap-2">
          <Button
            variant={sortBy === 'date' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSortBy('date')}
          >
            By Date
          </Button>
          <Button
            variant={sortBy === 'topic' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSortBy('topic')}
          >
            By Topic
          </Button>
        </div>
      </div>

      <div className="space-y-3">
        {filteredConversations.map((conversation) => (
          <div
            key={conversation.id}
            className="p-4 border rounded-lg hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => onSelectConversation(conversation)}
          >
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-800 mb-1">
                  {conversation.topic}
                </h3>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <span>{new Date(conversation.createdAt).toLocaleDateString()}</span>
                  <span>{new Date(conversation.createdAt).toLocaleTimeString()}</span>
                  <span>{conversation.dialogue.length} lines</span>
                </div>
                <div className="mt-2 text-sm text-gray-500">
                  First line: {conversation.dialogue[0]?.english.slice(0, 100)}...
                </div>
              </div>
              
              <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={async () => await onToggleFavorite(conversation.id)}
                  className={conversation.isFavorite ? 'text-yellow-500' : ''}
                >
                  <Star size={16} fill={conversation.isFavorite ? 'currentColor' : 'none'} />
                </Button>
              </div>
            </div>
          </div>
        ))}

        {filteredConversations.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <p>No conversations found</p>
            <p className="text-sm mt-2">
              {filter === 'favorites' ? 'Try marking some conversations as favorites' : 'Start a new conversation to see it here'}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}