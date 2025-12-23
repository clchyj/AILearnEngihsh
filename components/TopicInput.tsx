'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'

interface TopicInputProps {
  onSubmit: (topic: string) => void
  loading: boolean
}

export default function TopicInput({ onSubmit, loading }: TopicInputProps) {
  const [topic, setTopic] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (topic.trim()) {
      onSubmit(topic.trim())
    }
  }

  const exampleTopics = [
    'Daily routine',
    'Hobbies and interests',
    'Travel experiences',
    'Food and restaurants',
    'Weather and seasons',
    'Movies and music'
  ]

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Choose a Topic</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Enter a topic to practice..."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            disabled={loading}
          />
        </div>
        
        <Button type="submit" disabled={loading || !topic.trim()} className="w-full">
          {loading ? 'Generating...' : 'Generate Conversation'}
        </Button>
      </form>

      <div className="mt-6">
        <p className="text-sm text-gray-600 mb-3">Or choose from examples:</p>
        <div className="flex flex-wrap gap-2">
          {exampleTopics.map((example) => (
            <Button
              key={example}
              variant="outline"
              size="sm"
              onClick={() => setTopic(example)}
              disabled={loading}
            >
              {example}
            </Button>
          ))}
        </div>
      </div>
    </div>
  )
}