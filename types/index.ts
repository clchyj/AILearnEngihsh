export interface DialogueLine {
  speaker: 'A' | 'B'
  english: string
  chinese: string
  keyWords: Array<{
    word: string
    phonetic: string
    chinese: string
  }>
}

export interface Conversation {
  id: string
  topic: string
  dialogue: DialogueLine[]
  createdAt: string
  isFavorite: boolean
}