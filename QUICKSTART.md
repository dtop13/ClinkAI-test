# Quick Start Guide - 5 Minutes

The absolute fastest way to get started if you're comfortable with the command line.

## Prerequisites

- Node.js 18+ installed
- PostgreSQL installed
- Git installed

## Fast Setup (Copy & Paste)

### 1. Download the Code

```bash
# Clone the repository
git clone https://github.com/dtop13/ClinkAI-test.git
cd ClinkAI-test

# Switch to the correct branch
git checkout claude/defi-ai-assistant-mvp-011CUr43GTxnWkBmoxpSjKcJ
```

### 2. Install Ollama (Free AI)

**macOS/Linux:**
```bash
curl -fsSL https://ollama.com/install.sh | sh
ollama pull llama3.2
ollama serve &
```

**Windows:**
- Download from: https://ollama.com/download/windows
- Install and run: `ollama pull llama3.2`

### 3. Setup Database

```bash
# Create database
createdb defi_ai_assistant

# Or on Windows/with password:
# psql -U postgres -c "CREATE DATABASE defi_ai_assistant;"
```

### 4. Configure Environment

```bash
# Copy example env file
cp .env.example .env

# Edit .env file - update your PostgreSQL password
nano .env  # or use any text editor
```

Minimum required in `.env`:
```env
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/defi_ai_assistant"
OLLAMA_BASE_URL="http://localhost:11434"
OLLAMA_MODEL="llama3.2"
```

### 5. Install & Run

```bash
# Install dependencies
npm install

# Setup database schema
npx prisma generate
npx prisma db push

# Start the app
npm run dev
```

### 6. Open Browser

Go to: **http://localhost:3000**

## Test the AI

1. Click the chat icon (💬) in the left sidebar
2. Type: "Help me create a simple DeFi yield strategy"
3. Press Enter

## Verify Everything Works

```bash
# In separate terminals, check:

# 1. Ollama is running
curl http://localhost:11434
# Should return: "Ollama is running"

# 2. Database is accessible
psql -d defi_ai_assistant -c "SELECT 1;"
# Should return: 1

# 3. Next.js is running
curl http://localhost:3000
# Should return HTML
```

## Common Issues

**"Cannot connect to database"**
```bash
# Check PostgreSQL is running
pg_ctl status
# Start if needed
pg_ctl start
```

**"Ollama not found"**
```bash
# Make sure Ollama is running
ollama serve
```

**"Port 3000 already in use"**
```bash
# Use different port
npm run dev -- -p 3001
```

## That's It!

You now have a running DeFi AI Assistant powered by free, open-source AI (Ollama).

For detailed explanations, see [SETUP_GUIDE.md](./SETUP_GUIDE.md)
