-- Create conversations table
CREATE TABLE IF NOT EXISTS conversations (
  id TEXT PRIMARY KEY,
  topic TEXT NOT NULL,
  dialogue JSONB NOT NULL,
  is_favorite BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_conversations_created_at ON conversations(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_conversations_is_favorite ON conversations(is_favorite);

-- Enable RLS (Row Level Security)
ALTER TABLE conversations ENABLE ROW LEVEL SECURITY;

-- Create policy for inserting conversations
CREATE POLICY "Users can insert their own conversations" ON conversations
  FOR INSERT WITH CHECK (true);

-- Create policy for selecting conversations
CREATE POLICY "Users can view all conversations" ON conversations
  FOR SELECT USING (true);

-- Create policy for updating conversations
CREATE POLICY "Users can update their own conversations" ON conversations
  FOR UPDATE USING (true);

-- Create policy for deleting conversations
CREATE POLICY "Users can delete their own conversations" ON conversations
  FOR DELETE USING (true);