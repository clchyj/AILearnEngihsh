# AI English Learning Application

An interactive web application for learning English through AI-generated conversations. Users can practice English conversations on various topics, view translations, analyze vocabulary, and track their learning progress.

## Features

- **AI-Powered Conversations**: Generate natural English dialogues on any topic using OpenAI
- **Bilingual Support**: View Chinese translations for all conversations
- **Text-to-Speech**: Click-to-pronounce functionality for sentences and words
- **Vocabulary Analysis**: Detailed word analysis with phonetics, definitions, and examples
- **Favorites System**: Save important conversations for future review
- **History Tracking**: Complete conversation history with filtering and sorting options
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **AI Integration**: OpenAI GPT-3.5-turbo
- **Additional**: Framer Motion, Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ installed
- OpenAI API key
- Supabase account and project

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai-english-learning
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   NEXT_PUBLIC_OPENAI_API_KEY=your_openai_api_key
   ```

4. **Set up Supabase database**
   
   - Create a new project in your Supabase dashboard
   - Run the SQL script from `supabase/schema.sql` in the Supabase SQL editor
   - Copy your Supabase URL and anon key to the `.env.local` file

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open the application**
   
   Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. **Start a Conversation**
   - Enter a topic you want to practice (e.g., "Daily routine", "Travel experiences")
   - Click "Generate Conversation" or choose from example topics

2. **Practice with the Dialogue**
   - Click on any sentence to analyze its vocabulary
   - Use the speaker icon to hear pronunciation
   - Toggle translations on/off with the Translation button

3. **Study Vocabulary**
   - Expand individual words to see phonetics and meanings
   - Click the "Analyze Words" section after selecting a sentence
   - Use the pronunciation button for each word

4. **Save and Review**
   - Mark important conversations as favorites
   - View your complete conversation history
   - Filter by favorites or sort by date/topic

## Project Structure

```
ai-english-learning/
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout component
│   └── page.tsx           # Main page component
├── components/             # React components
│   ├── ui/                # Reusable UI components
│   ├── ConversationCard.tsx
│   ├── HistoryView.tsx
│   ├── TopicInput.tsx
│   └── WordAnalysis.tsx
├── supabase/              # Database schema
│   └── schema.sql
├── types/                 # TypeScript type definitions
│   └── index.ts
├── utils/                 # Utility functions
│   ├── cn.ts
│   ├── openai.ts
│   └── supabase.ts
├── .env.local            # Environment variables (create this)
└── README.md
```

## Environment Variables

- `NEXT_PUBLIC_SUPABASE_URL`: Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Your Supabase anonymous key
- `NEXT_PUBLIC_OPENAI_API_KEY`: Your OpenAI API key

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For any questions or issues, please open an issue on the GitHub repository.

---

Happy learning! 🎓