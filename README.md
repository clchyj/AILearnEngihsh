# AI English Learning Application

An interactive web application for learning English through AI-generated conversations. Users can practice English conversations on various topics, view translations, analyze vocabulary, and track their learning progress.

## Features

- **AI-Powered Conversations**: Generate natural English dialogues on any topic using configurable AI models
- **Multiple AI Model Support**: Choose from GPT-3.5, GPT-4, GPT-4 Turbo, Claude 3, or custom endpoints
- **Flexible Configuration**: Configure API keys, base URLs, model parameters, and more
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
- **AI Integration**: OpenAI API, Anthropic Claude, Custom endpoints
- **Additional**: Framer Motion, Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ installed
- AI API key (OpenAI, Anthropic, or compatible API)
- Supabase account and project

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/clchyj/AILearnEngihsh.git
   cd AILearnEngihsh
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
   ```

4. **Set up Supabase database**
   
   - Create a new project in your Supabase dashboard
   - Run the SQL script from `supabase/schema.sql` in the Supabase SQL editor
   - Copy your Supabase URL and anon key to the `.env.local` file

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Configure AI Settings**
   
   - Open the application in your browser
   - Click the "AI Settings" button in the top right
   - Enter your API key and select your preferred model
   - Adjust temperature and max tokens as needed
   - Save the configuration

7. **Start Learning**
   
   Navigate to [http://localhost:3000](http://localhost:3000) and start practicing!

## AI Configuration

The application supports multiple AI providers and models:

### Supported Models
- **OpenAI**: GPT-3.5 Turbo, GPT-4, GPT-4 Turbo
- **Anthropic**: Claude 3
- **Custom**: Any OpenAI-compatible API endpoint

### Configuration Options
- **API Key**: Your service provider API key
- **Base URL**: Custom API endpoint (optional, defaults to OpenAI)
- **Model**: Select from supported models
- **Temperature**: Control response creativity (0.0-2.0)
- **Max Tokens**: Maximum response length

### Using Custom APIs
You can use any OpenAI-compatible API by:
1. Setting the Base URL to your API endpoint
2. Entering your API key
3. Selecting the appropriate model name

## Usage

1. **Configure AI Settings**
   - Click "AI Settings" to set up your API
   - Choose your preferred model and parameters
   - Save your configuration

2. **Start a Conversation**
   - Enter a topic you want to practice
   - Click "Generate Conversation" or choose from examples
   - The AI will generate a dialogue based on your settings

3. **Practice with the Dialogue**
   - Click on any sentence to analyze its vocabulary
   - Use the speaker icon to hear pronunciation
   - Toggle translations on/off with the Translation button

4. **Study Vocabulary**
   - Expand individual words to see phonetics and meanings
   - Click the word analysis section after selecting a sentence
   - Use the pronunciation button for each word

5. **Save and Review**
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
│   ├── AIConfig.tsx       # AI configuration panel
│   ├── ConversationCard.tsx
│   ├── HistoryView.tsx
│   ├── TopicInput.tsx
│   └── WordAnalysis.tsx
├── supabase/              # Database schema
│   └── schema.sql
├── types/                 # TypeScript type definitions
│   └── index.ts
├── utils/                 # Utility functions
│   ├── ai-config.ts       # AI configuration management
│   ├── cn.ts
│   ├── openai.ts          # AI API integration
│   └── supabase-client.ts
├── .env.local            # Environment variables (create this)
└── README.md
```

## Environment Variables

- `NEXT_PUBLIC_SUPABASE_URL`: Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Your Supabase anonymous key

Note: AI configuration is handled through the in-app settings panel and stored locally in your browser for security.

## API Integration

The application supports various AI APIs:

### OpenAI
- Models: gpt-3.5-turbo, gpt-4, gpt-4-turbo-preview
- Base URL: https://api.openai.com/v1
- Get API key from https://platform.openai.com

### Anthropic Claude
- Model: claude-3
- Base URL: Custom endpoint required
- Get API key from https://console.anthropic.com

### Custom APIs
Any OpenAI-compatible API endpoint can be used by configuring the base URL and model name accordingly.

## Security Notes

- API keys are stored locally in your browser using localStorage
- No API keys are sent to external servers except the configured AI provider
- The Supabase configuration uses the anonymous key for client-side access

## Troubleshooting

### Common Issues

1. **"API Key is required" error**
   - Go to AI Settings and configure your API key
   - Ensure the key is valid and has sufficient credits

2. **Failed to generate conversation**
   - Check your internet connection
   - Verify the API endpoint is accessible
   - Try a different model or adjust parameters

3. **Words not analyzing**
   - Ensure you have configured AI settings
   - Check if the selected model supports the analysis feature
   - Try refreshing the page and re-analyzing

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