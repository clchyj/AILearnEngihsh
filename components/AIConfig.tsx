'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { AIConfig, AIModel, AI_MODELS } from '@/types'
import { getAIConfig, saveAIConfig, resetAIConfig } from '@/utils/ai-config'
import { Settings, Eye, EyeOff, RotateCcw, Check } from 'lucide-react'

interface AIConfigProps {
  onClose: () => void
  onConfigChange: (config: AIConfig) => void
}

export default function AIConfigComponent({ onClose, onConfigChange }: AIConfigProps) {
  const [config, setConfig] = useState<AIConfig>(getAIConfig())
  const [showApiKey, setShowApiKey] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    const currentConfig = getAIConfig()
    setConfig(currentConfig)
  }, [])

  const handleSave = () => {
    saveAIConfig(config)
    onConfigChange(config)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const handleReset = () => {
    resetAIConfig()
    const defaultConfig = getAIConfig()
    setConfig(defaultConfig)
    onConfigChange(defaultConfig)
  }

  const updateConfig = (updates: Partial<AIConfig>) => {
    const newConfig = { ...config, ...updates }
    setConfig(newConfig)
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-2">
          <Settings size={24} />
          <h2 className="text-2xl font-semibold text-gray-800">AI Configuration</h2>
        </div>
        <Button variant="outline" onClick={onClose}>
          ×
        </Button>
      </div>

      <div className="space-y-6">
        {/* API Key */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            API Key
          </label>
          <div className="flex gap-2">
            <div className="flex-1 relative">
              <input
                type={showApiKey ? 'text' : 'password'}
                value={config.apiKey}
                onChange={(e) => updateConfig({ apiKey: e.target.value })}
                placeholder="Enter your API key"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
            <Button
              variant="outline"
              onClick={() => setShowApiKey(!showApiKey)}
            >
              {showApiKey ? <EyeOff size={16} /> : <Eye size={16} />}
            </Button>
          </div>
          <p className="text-sm text-gray-500 mt-1">
            Your API key is stored locally in your browser
          </p>
        </div>

        {/* Base URL */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Base URL (Optional)
          </label>
          <input
            type="text"
            value={config.baseURL || ''}
            onChange={(e) => updateConfig({ baseURL: e.target.value || undefined })}
            placeholder="https://api.openai.com/v1"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
          <p className="text-sm text-gray-500 mt-1">
            Use custom endpoint for compatible APIs (leave blank for OpenAI)
          </p>
        </div>

        {/* Model Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Model
          </label>
          <select
            value={config.model}
            onChange={(e) => updateConfig({ model: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            {Object.entries(AI_MODELS).map(([key, model]) => (
              <option key={key} value={key}>
                {model.name} ({model.provider})
              </option>
            ))}
          </select>
          <p className="text-sm text-gray-500 mt-1">
            Max tokens: {AI_MODELS[config.model as keyof typeof AI_MODELS]?.maxTokens || 4096}
          </p>
        </div>

        {/* Temperature */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Temperature: {config.temperature}
          </label>
          <input
            type="range"
            min="0"
            max="2"
            step="0.1"
            value={config.temperature}
            onChange={(e) => updateConfig({ temperature: parseFloat(e.target.value) })}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-gray-500">
            <span>Precise (0)</span>
            <span>Balanced (1)</span>
            <span>Creative (2)</span>
          </div>
        </div>

        {/* Max Tokens */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Max Tokens: {config.maxTokens}
          </label>
          <input
            type="range"
            min="100"
            max="4000"
            step="100"
            value={config.maxTokens}
            onChange={(e) => updateConfig({ maxTokens: parseInt(e.target.value) })}
            className="w-full"
          />
          <p className="text-sm text-gray-500 mt-1">
            Maximum response length (higher values use more credits)
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-4">
          <Button onClick={handleSave} className="flex-1">
            {saved ? <><Check size={16} className="mr-2" /> Saved!</> : 'Save Configuration'}
          </Button>
          <Button variant="outline" onClick={handleReset} className="flex items-center gap-2">
            <RotateCcw size={16} />
            Reset
          </Button>
        </div>

        {/* Status */}
        <div className="mt-4 p-3 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600">
            <strong>Current Status:</strong>
          </p>
          <p className="text-sm">
            API Key: {config.apiKey ? '✓ Configured' : '✗ Not set'}
          </p>
          <p className="text-sm">
            Model: {AI_MODELS[config.model as keyof typeof AI_MODELS]?.name}
          </p>
        </div>
      </div>
    </div>
  )
}