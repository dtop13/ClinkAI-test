# DeFi AI Assistant MVP

An AI-powered DeFi strategy builder and portfolio manager using **open-source AI** (Ollama) instead of proprietary APIs.

## Features

- 🤖 **Open-Source AI Integration**: Uses Ollama with Llama 3.2 (or other models) instead of OpenAI
- 💬 **AI Chat Interface**: Conversational interface for creating DeFi strategies
- 🔗 **Web3 Integration**: Connect wallet via MetaMask, WalletConnect, or Coinbase Wallet
- 📊 **Strategy Builder**: Visual strategy builder with step-by-step execution
- 🏦 **DeFi Protocol Support**:
  - Uniswap V3 (DEX swaps and liquidity)
  - Aave V3 (Lending and borrowing)
  - Lido (Liquid staking)
- ⚠️ **Risk Analysis**: Comprehensive risk assessment for strategies
- 💾 **Strategy Persistence**: Save and manage your strategies
- 🌐 **Multi-Chain**: Ethereum, Polygon, Arbitrum, Base, Optimism

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React, TypeScript, Tailwind CSS
- **AI**: Ollama (Open Source) - replacing OpenAI
- **Web3**: wagmi, viem, RainbowKit
- **Database**: PostgreSQL with Prisma ORM
- **State Management**: Zustand, React Query
- **DeFi SDKs**: Uniswap SDK, Aave helpers

## Prerequisites

1. **Node.js** 18+ and npm
2. **PostgreSQL** database
3. **Ollama** installed and running locally

### Installing Ollama

Visit [ollama.com](https://ollama.com) and install for your platform.

Then pull a model:

```bash
# Pull Llama 3.2 (default)
ollama pull llama3.2

# Or try other models:
ollama pull mistral
ollama pull codellama
ollama pull llama2
```

Start Ollama:
```bash
ollama serve
```

Ollama will run on `http://localhost:11434` by default.

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
git clone <repository-url>
cd ClinkAI-test
npm install
```

### 2. Configure Environment Variables

Copy the example environment file:

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/defi_ai_assistant"

# Ollama (Open Source AI)
OLLAMA_BASE_URL="http://localhost:11434"
OLLAMA_MODEL="llama3.2"

# WalletConnect Project ID (get from https://cloud.walletconnect.com)
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID="your_project_id"
```

### 3. Set Up Database

Create a PostgreSQL database:

```bash
createdb defi_ai_assistant
```

Run Prisma migrations:

```bash
npx prisma generate
npx prisma db push
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
ClinkAI-test/
├── app/                    # Next.js 14 App Router
│   ├── (dashboard)/       # Dashboard routes
│   │   ├── chat/          # AI chat interface
│   │   ├── strategies/    # Strategy management
│   │   └── layout.tsx     # Dashboard layout
│   ├── api/               # API routes
│   │   ├── ai/            # Ollama AI integration
│   │   └── strategies/    # Strategy CRUD
│   └── layout.tsx         # Root layout
├── components/            # React components
│   ├── ui/                # Base UI components
│   ├── chat/              # Chat interface
│   ├── strategy/          # Strategy builder
│   ├── wallet/            # Wallet components
│   ├── risk/              # Risk analysis
│   └── layout/            # Layout components
├── lib/                   # Utilities
│   ├── web3/              # Web3 configuration
│   ├── ai/                # Ollama AI client
│   ├── protocols/         # DeFi protocol integrations
│   └── db/                # Prisma client
├── hooks/                 # Custom React hooks
├── types/                 # TypeScript types
└── prisma/                # Database schema
```

## Using the AI Assistant

### Available Commands

1. **Create Yield Strategy**:
   ```
   I want to earn yield on 1000 USDC with medium risk tolerance
   ```

2. **Liquidity Provision**:
   ```
   Help me provide liquidity for ETH/USDC on Uniswap
   ```

3. **Staking Strategy**:
   ```
   I have 5 ETH and want to stake it using Lido
   ```

4. **Complex Strategy**:
   ```
   Create a strategy that:
   1. Swaps ETH to stETH
   2. Provides liquidity on Uniswap
   3. Stakes LP tokens for additional rewards
   ```

### Switching AI Models

To use a different Ollama model, update your `.env`:

```env
OLLAMA_MODEL="mistral"  # or "codellama", "llama2", etc.
```

Then restart the dev server.

## DeFi Protocols Integration

### Uniswap V3
- Token swaps
- Liquidity provision
- LP token staking

### Aave V3
- Supply assets to earn interest
- Borrow against collateral
- Flash loans (advanced)

### Lido
- Liquid ETH staking
- Earn staking rewards while maintaining liquidity
- stETH integration

## Development Roadmap

### Current MVP Features
- ✅ Open-source AI integration (Ollama)
- ✅ Chat interface
- ✅ Wallet connection
- ✅ Strategy builder
- ✅ DeFi protocol integrations
- ✅ Risk analysis
- ✅ Database persistence

### Future Enhancements
- [ ] Multi-provider AI (Claude, Mistral, etc.)
- [ ] Automated strategy execution
- [ ] More DeFi protocols (Curve, Balancer, etc.)
- [ ] Additional chains (Solana, Avalanche, etc.)
- [ ] Historical performance tracking
- [ ] Strategy backtesting
- [ ] Mobile app (React Native)
- [ ] Social features (share strategies)

## Architecture Decisions

### Why Ollama Instead of OpenAI?

1. **Free and Open Source**: No API costs
2. **Privacy**: All AI processing happens locally
3. **Customizable**: Use any model you prefer
4. **No Rate Limits**: Run as many queries as you need
5. **Offline Capable**: Works without internet

### Migration from OpenAI

The AI client (`lib/ai/client.ts`) provides the same interface as OpenAI's API but uses Ollama instead. Key differences:

- **Streaming**: Supported via Server-Sent Events
- **Models**: Use Llama 3.2, Mistral, CodeLlama, etc.
- **Local Processing**: All inference runs on your machine
- **No API Keys**: No need to manage API keys

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT

## Disclaimer

This is an MVP for educational and development purposes. Always audit smart contracts and understand the risks before interacting with DeFi protocols with real funds.

## Support

For issues and questions, please open an issue on GitHub or contact the development team.

---

**Note**: This project uses Ollama for AI processing, which runs locally on your machine. Make sure Ollama is installed and running before using the AI features.