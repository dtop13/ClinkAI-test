/**
 * Open-source AI Client using Ollama
 * This replaces OpenAI with a free, local AI solution
 */

interface OllamaMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

interface OllamaResponse {
  model: string;
  created_at: string;
  message: {
    role: string;
    content: string;
  };
  done: boolean;
}

export class AIClient {
  private baseUrl: string;
  private model: string;

  constructor() {
    // Use Ollama running locally or on a server
    this.baseUrl = process.env.OLLAMA_BASE_URL || 'http://localhost:11434';
    this.model = process.env.OLLAMA_MODEL || 'llama3.2'; // Default to Llama 3.2
  }

  /**
   * Chat with the AI model (non-streaming)
   */
  async chat(messages: OllamaMessage[]): Promise<string> {
    try {
      const response = await fetch(`${this.baseUrl}/api/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: this.model,
          messages,
          stream: false,
        }),
      });

      if (!response.ok) {
        throw new Error(`Ollama API error: ${response.statusText}`);
      }

      const data: OllamaResponse = await response.json();
      return data.message.content;
    } catch (error) {
      console.error('Error calling Ollama API:', error);
      throw new Error('Failed to get AI response');
    }
  }

  /**
   * Chat with the AI model (streaming)
   */
  async *chatStream(messages: OllamaMessage[]): AsyncGenerator<string> {
    try {
      const response = await fetch(`${this.baseUrl}/api/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: this.model,
          messages,
          stream: true,
        }),
      });

      if (!response.ok) {
        throw new Error(`Ollama API error: ${response.statusText}`);
      }

      const reader = response.body?.getReader();
      if (!reader) {
        throw new Error('No response body');
      }

      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          if (line.trim()) {
            try {
              const data: OllamaResponse = JSON.parse(line);
              if (data.message?.content) {
                yield data.message.content;
              }
            } catch (e) {
              // Skip invalid JSON
              console.warn('Failed to parse JSON:', line);
            }
          }
        }
      }
    } catch (error) {
      console.error('Error streaming from Ollama:', error);
      throw new Error('Failed to stream AI response');
    }
  }

  /**
   * Generate a DeFi strategy based on user input
   */
  async generateStrategy(userInput: string): Promise<string> {
    const systemPrompt = `You are an expert DeFi (Decentralized Finance) assistant. Your role is to help users create optimal yield farming and investment strategies.

When generating strategies, consider:
- User's risk tolerance
- Available capital
- Time horizon
- Current market conditions
- Gas fees and transaction costs
- Smart contract risks
- Impermanent loss for liquidity provision

Structure your responses with:
1. Strategy Overview
2. Step-by-step execution plan
3. Expected APY and returns
4. Risk assessment
5. Automation recommendations

Be specific about protocols (Uniswap, Aave, Lido, etc.) and provide actionable steps.`;

    const messages: OllamaMessage[] = [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userInput },
    ];

    return await this.chat(messages);
  }

  /**
   * Generate a DeFi strategy with streaming response
   */
  async *generateStrategyStream(userInput: string): AsyncGenerator<string> {
    const systemPrompt = `You are an expert DeFi (Decentralized Finance) assistant. Your role is to help users create optimal yield farming and investment strategies.

When generating strategies, consider:
- User's risk tolerance
- Available capital
- Time horizon
- Current market conditions
- Gas fees and transaction costs
- Smart contract risks
- Impermanent loss for liquidity provision

Structure your responses with:
1. Strategy Overview
2. Step-by-step execution plan
3. Expected APY and returns
4. Risk assessment
5. Automation recommendations

Be specific about protocols (Uniswap, Aave, Lido, etc.) and provide actionable steps.`;

    const messages: OllamaMessage[] = [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userInput },
    ];

    yield* this.chatStream(messages);
  }
}

// Export singleton instance
export const aiClient = new AIClient();
