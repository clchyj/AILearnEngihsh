import { supabase } from './supabase'
import { Conversation } from '@/types'

export async function saveConversation(conversation: Conversation) {
  const { data, error } = await supabase
    .from('conversations')
    .insert({
      id: conversation.id,
      topic: conversation.topic,
      dialogue: conversation.dialogue,
      is_favorite: conversation.isFavorite,
      created_at: conversation.createdAt
    })

  if (error) {
    console.error('Error saving conversation:', error)
    throw error
  }

  return data
}

export async function getConversations(): Promise<Conversation[]> {
  const { data, error } = await supabase
    .from('conversations')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching conversations:', error)
    return []
  }

  return data.map(conv => ({
    id: conv.id,
    topic: conv.topic,
    dialogue: conv.dialogue,
    createdAt: conv.created_at,
    isFavorite: conv.is_favorite
  }))
}

export async function toggleFavorite(conversationId: string) {
  const { data: current } = await supabase
    .from('conversations')
    .select('is_favorite')
    .eq('id', conversationId)
    .single()

  const { error } = await supabase
    .from('conversations')
    .update({ is_favorite: !current.is_favorite })
    .eq('id', conversationId)

  if (error) {
    console.error('Error toggling favorite:', error)
    throw error
  }
}

export async function deleteConversation(conversationId: string) {
  const { error } = await supabase
    .from('conversations')
    .delete()
    .eq('id', conversationId)

  if (error) {
    console.error('Error deleting conversation:', error)
    throw error
  }
}