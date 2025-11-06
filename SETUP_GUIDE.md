# Complete Setup Guide for Beginners

This guide will walk you through setting up the DeFi AI Assistant on your device, step by step. No prior experience required!

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Step 1: Install Required Software](#step-1-install-required-software)
3. [Step 2: Get the Code](#step-2-get-the-code)
4. [Step 3: Install Ollama (Free AI)](#step-3-install-ollama-free-ai)
5. [Step 4: Set Up Database](#step-4-set-up-database)
6. [Step 5: Configure the Application](#step-5-configure-the-application)
7. [Step 6: Install Project Dependencies](#step-6-install-project-dependencies)
8. [Step 7: Run the Application](#step-7-run-the-application)
9. [Step 8: Use the Application](#step-8-use-the-application)
10. [Troubleshooting](#troubleshooting)

---

## Prerequisites

You'll need:
- A computer running Windows, macOS, or Linux
- Internet connection
- About 30-60 minutes for setup
- At least 8GB of disk space

---

## Step 1: Install Required Software

### 1.1 Install Node.js

Node.js is required to run the application.

**For Windows:**
1. Go to https://nodejs.org/
2. Click the green "LTS" button to download (version 18 or higher)
3. Run the downloaded installer
4. Click "Next" through all steps (use default settings)
5. Click "Finish"

**For macOS:**
1. Go to https://nodejs.org/
2. Click the green "LTS" button to download
3. Open the downloaded `.pkg` file
4. Follow the installation wizard

**For Linux (Ubuntu/Debian):**
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

**Verify Installation:**
Open a terminal/command prompt and type:
```bash
node --version
npm --version
```
You should see version numbers (like v18.x.x and 9.x.x).

### 1.2 Install Git

Git is used to download the code from GitHub.

**For Windows:**
1. Go to https://git-scm.com/download/win
2. Download and run the installer
3. Use all default settings during installation

**For macOS:**
Git is usually pre-installed. If not:
```bash
xcode-select --install
```

**For Linux (Ubuntu/Debian):**
```bash
sudo apt-get install git
```

**Verify Installation:**
```bash
git --version
```

### 1.3 Install PostgreSQL Database

**For Windows:**
1. Go to https://www.postgresql.org/download/windows/
2. Download the PostgreSQL installer
3. Run installer, use these settings:
   - Port: 5432 (default)
   - Password: Create a password (remember it!)
   - Install everything (default)

**For macOS:**
Using Homebrew (easiest method):
```bash
# Install Homebrew if you don't have it
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install PostgreSQL
brew install postgresql@14
brew services start postgresql@14
```

**For Linux (Ubuntu/Debian):**
```bash
sudo apt-get update
sudo apt-get install postgresql postgresql-contrib
sudo systemctl start postgresql
```

**Verify Installation:**
```bash
psql --version
```

---

## Step 2: Get the Code

### Option A: Using Git (Recommended)

1. **Open Terminal/Command Prompt:**
   - **Windows**: Press `Win + R`, type `cmd`, press Enter
   - **macOS**: Press `Cmd + Space`, type "Terminal", press Enter
   - **Linux**: Press `Ctrl + Alt + T`

2. **Navigate to where you want to store the project:**
   ```bash
   # For example, go to your Documents folder
   cd Documents
   ```

3. **Clone the repository:**
   ```bash
   git clone https://github.com/dtop13/ClinkAI-test.git
   cd ClinkAI-test
   ```

4. **Switch to the correct branch:**
   ```bash
   git checkout claude/defi-ai-assistant-mvp-011CUr43GTxnWkBmoxpSjKcJ
   ```

### Option B: Download as ZIP (Alternative)

1. Go to: https://github.com/dtop13/ClinkAI-test
2. Click the green "Code" button
3. Click "Download ZIP"
4. Extract the ZIP file to a folder (e.g., `Documents/ClinkAI-test`)
5. Open Terminal/Command Prompt and navigate to that folder:
   ```bash
   cd Documents/ClinkAI-test
   ```

---

## Step 3: Install Ollama (Free AI)

Ollama is the free, open-source AI that replaces OpenAI.

### For Windows:

1. Go to https://ollama.com/download/windows
2. Download the installer (`OllamaSetup.exe`)
3. Run the installer
4. Once installed, Ollama will start automatically in the background

### For macOS:

1. Go to https://ollama.com/download/mac
2. Download the `.dmg` file
3. Open it and drag Ollama to Applications
4. Open Ollama from Applications

### For Linux:

```bash
curl -fsSL https://ollama.com/install.sh | sh
```

### Download AI Model:

After Ollama is installed, download the AI model:

**Windows (PowerShell or Command Prompt):**
```bash
ollama pull llama3.2
```

**macOS/Linux (Terminal):**
```bash
ollama pull llama3.2
```

This will download about 2GB of data. Wait for it to complete.

**Start Ollama Server:**

If Ollama isn't running automatically:

```bash
ollama serve
```

Keep this terminal window open while using the app.

**Verify Ollama is Running:**
```bash
curl http://localhost:11434
```
You should see: `Ollama is running`

---

## Step 4: Set Up Database

### Create a Database:

**Windows:**
1. Open Command Prompt as Administrator
2. Run:
```bash
psql -U postgres
```
3. Enter your PostgreSQL password
4. In the PostgreSQL prompt, type:
```sql
CREATE DATABASE defi_ai_assistant;
\q
```

**macOS:**
```bash
createdb defi_ai_assistant
```

**Linux:**
```bash
sudo -u postgres createdb defi_ai_assistant
```

---

## Step 5: Configure the Application

### 5.1 Create Environment File:

In your project folder (`ClinkAI-test`), create a file named `.env`:

**Windows (using Notepad):**
```bash
notepad .env
```

**macOS/Linux:**
```bash
nano .env
```

### 5.2 Add Configuration:

Copy and paste this into the `.env` file:

```env
# Database Connection
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/defi_ai_assistant"

# Ollama AI Configuration
OLLAMA_BASE_URL="http://localhost:11434"
OLLAMA_MODEL="llama3.2"

# WalletConnect (Optional - you can get this later)
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID="your_project_id"
```

**Important:** Replace `YOUR_PASSWORD` with your PostgreSQL password!

### 5.3 Get WalletConnect Project ID (Optional):

1. Go to https://cloud.walletconnect.com
2. Sign up for free
3. Create a new project
4. Copy the "Project ID"
5. Replace `your_project_id` in the `.env` file

**Save and close the file:**
- **Notepad**: Click File → Save
- **Nano**: Press `Ctrl + X`, then `Y`, then Enter

---

## Step 6: Install Project Dependencies

In your terminal (in the `ClinkAI-test` folder), run:

```bash
npm install
```

This will take 5-10 minutes to download all required packages.

### Set Up Database Schema:

```bash
npx prisma generate
npx prisma db push
```

---

## Step 7: Run the Application

### Start the Development Server:

```bash
npm run dev
```

You should see output like:
```
▲ Next.js 16.0.1
- Local:        http://localhost:3000
- Ready in 2.3s
```

### Open the Application:

Open your web browser and go to:
```
http://localhost:3000
```

🎉 **The DeFi AI Assistant should now be running!**

---

## Step 8: Use the Application

### 8.1 Navigate the Interface

You'll see three main sections:
- **Left Sidebar**: Navigation icons
- **Center**: Main content area
- **Right Sidebar**: Strategy summary

### 8.2 Connect Your Wallet (Optional)

1. Click "Connect Wallet" in the top-right corner
2. Choose your wallet (MetaMask, WalletConnect, etc.)
3. Approve the connection

**Don't have a wallet?** You can still use the AI features without connecting.

### 8.3 Chat with AI

1. Click the **chat icon** (💬) in the left sidebar
2. Type a message like:
   ```
   I want to earn yield on 1000 USDC with low risk
   ```
3. Press Enter or click Send
4. The AI will generate a DeFi strategy for you!

### 8.4 Example Prompts to Try:

- "Help me provide liquidity for ETH/USDC on Uniswap"
- "I have 5 ETH and want to stake it using Lido"
- "Create a low-risk strategy for $10,000"
- "What are the risks of yield farming?"

---

## Troubleshooting

### Problem: "Cannot connect to database"

**Solution:**
1. Make sure PostgreSQL is running:
   ```bash
   # Windows
   pg_ctl status

   # macOS/Linux
   brew services list  # or
   sudo systemctl status postgresql
   ```
2. Check your password in `.env` file
3. Try recreating the database

### Problem: "Ollama not responding"

**Solution:**
1. Make sure Ollama is running:
   ```bash
   ollama serve
   ```
2. Test connection:
   ```bash
   curl http://localhost:11434
   ```
3. Make sure you downloaded the model:
   ```bash
   ollama list
   ```

### Problem: "Port 3000 is already in use"

**Solution:**
Kill the process using that port:

**Windows:**
```bash
netstat -ano | findstr :3000
taskkill /PID <PID_NUMBER> /F
```

**macOS/Linux:**
```bash
lsof -ti:3000 | xargs kill -9
```

Or use a different port:
```bash
npm run dev -- -p 3001
```
Then open http://localhost:3001

### Problem: "npm install fails"

**Solution:**
1. Delete `node_modules` folder and `package-lock.json`
2. Run:
   ```bash
   npm cache clean --force
   npm install
   ```

### Problem: AI responses are slow

**Solution:**
- Ollama uses your CPU/GPU. Larger models are slower
- Try a smaller model:
  ```bash
  ollama pull llama3.2:1b  # Smaller, faster model
  ```
- Update `.env`:
  ```
  OLLAMA_MODEL="llama3.2:1b"
  ```

---

## Common Commands Reference

```bash
# Start the application
npm run dev

# Stop the application
# Press Ctrl + C in the terminal

# Start Ollama
ollama serve

# Check Ollama models
ollama list

# Update dependencies
npm install

# Reset database
npx prisma db push --force-reset

# View logs
npm run dev --verbose
```

---

## Getting Help

If you encounter issues:

1. **Check the logs** in the terminal for error messages
2. **Make sure all services are running:**
   - PostgreSQL database
   - Ollama AI server
   - Next.js dev server
3. **Ask for help** by creating an issue with:
   - Your operating system
   - Error messages
   - Steps you've tried

---

## Next Steps

Once everything is running:

1. ✅ Explore the AI chat interface
2. ✅ Try generating different DeFi strategies
3. ✅ Connect your wallet (optional)
4. ✅ View risk analysis for strategies
5. ✅ Save and manage your strategies

---

**Important Security Note:**
- Never share your `.env` file (it contains passwords)
- Test with small amounts first
- Always understand the risks before using real funds
- This is an MVP for learning and development

---

Enjoy using your DeFi AI Assistant! 🚀
