# Architecture Overview

Visual guide to understand how the DeFi AI Assistant works.

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         User's Browser                          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐         │
│  │ Chat UI      │  │ Wallet       │  │ Strategy     │         │
│  │ Interface    │  │ Connection   │  │ Builder      │         │
│  └──────────────┘  └──────────────┘  └──────────────┘         │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    Next.js Application                          │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  App Router (React Server Components)                    │  │
│  │  - /dashboard        - Main dashboard                    │  │
│  │  - /dashboard/chat   - AI chat interface                 │  │
│  │  - /dashboard/strategies - Strategy management           │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  API Routes                                              │  │
│  │  - /api/ai/chat      - Chat with AI                     │  │
│  │  - /api/ai/stream    - Streaming responses              │  │
│  │  - /api/strategies   - CRUD operations                  │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
         │                    │                    │
         ▼                    ▼                    ▼
┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐
│  Ollama (AI)    │  │  PostgreSQL     │  │  Blockchain     │
│                 │  │  Database       │  │  (via RPC)      │
│  - Llama 3.2    │  │                 │  │                 │
│  - Local        │  │  - Users        │  │  - Ethereum     │
│  - Free         │  │  - Strategies   │  │  - Polygon      │
│  - No API key   │  │  - Sessions     │  │  - Arbitrum     │
└─────────────────┘  └─────────────────┘  └─────────────────┘
```

## Data Flow

### 1. User Asks AI for Strategy

```
User types message
    │
    ▼
ChatInterface.tsx (React Component)
    │
    ▼
POST /api/ai/chat (API Route)
    │
    ▼
AIClient.chatStream() (lib/ai/client.ts)
    │
    ▼
Ollama API (localhost:11434)
    │
    ▼
Stream response back to user
    │
    ▼
Display in ChatMessage component
```

### 2. User Connects Wallet

```
User clicks "Connect Wallet"
    │
    ▼
RainbowKit Modal opens
    │
    ▼
User selects wallet (MetaMask, etc.)
    │
    ▼
wagmi connects to wallet
    │
    ▼
Wallet address stored in React state
    │
    ▼
Can now interact with blockchain
```

### 3. Execute DeFi Strategy

```
AI generates strategy
    │
    ▼
Parse strategy steps
    │
    ▼
Display in StrategyBuilder
    │
    ▼
User reviews and approves
    │
    ▼
For each step:
  │
  ├─ Get protocol adapter (Uniswap/Aave/Lido)
  │
  ├─ Build transaction
  │
  ├─ Estimate gas
  │
  ├─ User approves in wallet
  │
  ├─ Execute transaction
  │
  └─ Wait for confirmation
    │
    ▼
Save execution to database
    │
    ▼
Update UI with results
```

## Tech Stack Layers

```
┌─────────────────────────────────────────────────────────────┐
│ Presentation Layer                                          │
│ - React 19                                                  │
│ - Next.js 14 App Router                                    │
│ - Tailwind CSS                                             │
│ - shadcn/ui components                                     │
└─────────────────────────────────────────────────────────────┘
                           │
┌─────────────────────────────────────────────────────────────┐
│ State Management                                            │
│ - Zustand (client state)                                   │
│ - React Query (server state)                               │
│ - wagmi (Web3 state)                                       │
└─────────────────────────────────────────────────────────────┘
                           │
┌─────────────────────────────────────────────────────────────┐
│ Business Logic                                              │
│ - AI Strategy Generation (lib/ai/)                         │
│ - DeFi Protocol Adapters (lib/protocols/)                  │
│ - Risk Analysis (components/risk/)                         │
└─────────────────────────────────────────────────────────────┘
                           │
┌─────────────────────────────────────────────────────────────┐
│ External Services                                           │
│ - Ollama (Local AI)                                        │
│ - PostgreSQL (Database)                                    │
│ - Blockchain RPC (Alchemy/Infura)                         │
└─────────────────────────────────────────────────────────────┘
```

## Key Components

### Frontend Components

```
components/
├── layout/
│   ├── AppLayout.tsx           - Main 3-panel layout
│   ├── LayoutSidebar.tsx       - Left navigation
│   ├── TopBar.tsx              - Header with wallet
│   └── StrategySidebar.tsx     - Right strategy summary
│
├── chat/
│   ├── ChatInterface.tsx       - Chat UI with input
│   └── ChatMessage.tsx         - Individual messages
│
├── strategy/
│   └── StrategyBuilder.tsx     - Visual strategy flow
│
├── risk/
│   └── RiskAnalysis.tsx        - Risk assessment display
│
└── wallet/
    └── TransactionButton.tsx   - Transaction execution
```

### Backend Services

```
lib/
├── ai/
│   ├── client.ts               - Ollama API client
│   └── prompts.ts              - AI prompt templates
│
├── protocols/
│   ├── base.ts                 - Protocol adapter interface
│   ├── uniswap.ts              - Uniswap V3 integration
│   ├── aave.ts                 - Aave V3 integration
│   └── lido.ts                 - Lido integration
│
├── web3/
│   ├── config.ts               - wagmi configuration
│   └── chains.ts               - Supported chains
│
└── db/
    └── prisma.ts               - Database client
```

## Database Schema

```
┌─────────────────────────────────────────────────────────────┐
│ users                                                       │
│ - id: string (primary key)                                 │
│ - address: string (wallet address)                         │
│ - createdAt: DateTime                                      │
│ - updatedAt: DateTime                                      │
└─────────────────────────────────────────────────────────────┘
                    │
                    │ 1:N
                    ▼
┌─────────────────────────────────────────────────────────────┐
│ strategies                                                  │
│ - id: string (primary key)                                 │
│ - userId: string (foreign key)                             │
│ - name: string                                             │
│ - description: string                                      │
│ - steps: JSON (array of strategy steps)                   │
│ - metadata: JSON (APY, risks, etc.)                       │
│ - chain: string                                            │
│ - status: string (draft/active/completed)                 │
│ - createdAt: DateTime                                      │
│ - updatedAt: DateTime                                      │
└─────────────────────────────────────────────────────────────┘
                    │
                    │ 1:N
                    ▼
┌─────────────────────────────────────────────────────────────┐
│ strategy_executions                                         │
│ - id: string (primary key)                                 │
│ - strategyId: string (foreign key)                         │
│ - txHash: string (transaction hash)                        │
│ - status: string (pending/executing/completed/failed)     │
│ - result: JSON                                             │
│ - error: string                                            │
│ - createdAt: DateTime                                      │
│ - updatedAt: DateTime                                      │
└─────────────────────────────────────────────────────────────┘
```

## AI Integration

### How Ollama Replaces OpenAI

**Traditional (OpenAI):**
```javascript
import OpenAI from 'openai';
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const response = await openai.chat.completions.create({
  model: "gpt-4",
  messages: [{ role: "user", content: "Hello" }],
  stream: true
});
```

**Our Implementation (Ollama):**
```javascript
import { aiClient } from '@/lib/ai/client';

// Same interface, but uses Ollama instead!
const response = await aiClient.chat([
  { role: "user", content: "Hello" }
]);

// Streaming also supported
for await (const chunk of aiClient.chatStream(messages)) {
  console.log(chunk);
}
```

### Benefits

| Feature | OpenAI | Ollama |
|---------|---------|---------|
| Cost | $0.01-0.06 per 1K tokens | **FREE** |
| Privacy | Data sent to OpenAI servers | **100% local** |
| Rate Limits | Yes (tier-based) | **None** |
| Models | GPT-3.5, GPT-4 | Llama, Mistral, many more |
| API Key | Required | **Not needed** |
| Internet | Required | **Optional** |

## DeFi Protocol Integration

### Protocol Adapter Pattern

Each DeFi protocol has an adapter that implements:

```typescript
interface ProtocolAdapter {
  name: string;
  type: 'dex' | 'lending' | 'staking' | 'liquidity';
  supportedChains: number[];

  getApy(params: any): Promise<number>;
  estimateGas(action: string, params: any): Promise<string>;
  validateParams(action: string, params: any): boolean;
}
```

### Supported Protocols

1. **Uniswap V3** (DEX)
   - Token swaps
   - Add/remove liquidity
   - Position management

2. **Aave V3** (Lending)
   - Supply assets
   - Borrow against collateral
   - Repay and withdraw

3. **Lido** (Staking)
   - Stake ETH for stETH
   - Liquid staking rewards
   - Unstaking

### Adding New Protocols

To add a new protocol (e.g., Curve):

1. Create `lib/protocols/curve.ts`
2. Implement `ProtocolAdapter` interface
3. Add to protocol registry
4. Update AI prompts to mention the protocol

## Security Architecture

### Environment Variables
```
.env (never committed)
  ├── DATABASE_URL (PostgreSQL connection)
  ├── OLLAMA_BASE_URL (AI service)
  └── NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID
```

### Transaction Safety
- All transactions require wallet approval
- Gas estimation before execution
- Slippage protection
- Transaction simulation (optional)

### Data Privacy
- AI processing is 100% local (Ollama)
- No user data sent to external AI services
- Wallet addresses never stored in plain text
- Database credentials in `.env` only

## Performance Optimizations

### Frontend
- React Server Components (reduce client JS)
- Dynamic imports for heavy components
- Image optimization (Next.js built-in)
- CSS purging (Tailwind)

### Backend
- Edge runtime for API routes (faster cold starts)
- Database connection pooling (Prisma)
- React Query caching (reduce API calls)

### AI
- Streaming responses (better UX)
- Model caching (Ollama)
- Prompt optimization (fewer tokens)

## Deployment Architecture

```
Development:
localhost:3000 (Next.js) → localhost:11434 (Ollama) → localhost:5432 (PostgreSQL)

Production (example):
Vercel (Next.js) → Dedicated Server (Ollama) → Supabase/Neon (PostgreSQL)
                 → Blockchain RPCs (Alchemy/Infura)
```

## Monitoring & Debugging

### Development Tools
- React DevTools (component inspection)
- Network tab (API calls)
- Console logs (debugging)
- Prisma Studio (database GUI)

### Useful Commands
```bash
# View database
npx prisma studio

# Check Ollama
ollama list
ollama ps

# View logs
npm run dev --verbose

# Test AI directly
curl http://localhost:11434/api/chat -d '{
  "model": "llama3.2",
  "messages": [{"role": "user", "content": "Hello"}]
}'
```

## Next Steps

- Read [SETUP_GUIDE.md](./SETUP_GUIDE.md) for installation
- Check [QUICKSTART.md](./QUICKSTART.md) for fast setup
- See [README.md](./README.md) for features and usage
