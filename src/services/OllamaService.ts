import fetch from 'node-fetch';
import { OllamaChatRequest, OllamaChatResponse, OllamaConfig, OllamaError } from '../types/ollama.types';
import { Logger } from '../utils/logger';

export class OllamaService {
  private config: OllamaConfig;
  private logger: Logger;

  constructor(config: OllamaConfig, logger?: Logger) {
    this.config = config;
    this.logger = logger || new Logger('OllamaService');
  }

  async generateCode(userPrompt: string): Promise<string> {
    const request = this.buildRequest(userPrompt);
    this.logger.debug('Sending request to Ollama', { model: this.config.model });

    try {
      const response = await this.executeRequest(request);
      return response.message.content;
    } catch (error) {
      this.logger.error('Ollama request failed', error);
      throw this.handleError(error);
    }
  }

  private buildRequest(userPrompt: string): OllamaChatRequest {
    return {
      model: this.config.model,
      stream: false,
      messages: [
        {
          role: 'system',
          content: this.config.systemPrompt,
        },
        {
          role: 'user',
          content: userPrompt,
        },
      ],
      options: {
        temperature: this.config.temperature,
        num_predict: this.config.num_predict,
      },
    };
  }

  private async executeRequest(request: OllamaChatRequest): Promise<OllamaChatResponse> {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), this.config.timeout);

    try {
      const response = await fetch(this.config.url, {
        method: 'POST',
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(request),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data = (await response.json()) as OllamaChatResponse;
      this.logger.debug('Ollama response received', {
        model: data.model,
        done: data.done,
      });

      if (!data.message?.content) {
        throw new Error('Invalid response: missing message content');
      }

      return data;
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') {
        throw new Error(`Request timeout after ${this.config.timeout}ms`);
      }
      throw error;
    } finally {
      clearTimeout(timeout);
    }
  }

  private handleError(error: unknown): OllamaError {
    if (error instanceof Error) {
      if (error.message.includes('timeout')) {
        return {
          type: 'timeout',
          message: `Ollama non ha risposto entro ${this.config.timeout / 1000}s`,
        };
      }
      if (error.message.includes('HTTP')) {
        const statusMatch = error.message.match(/HTTP (\d+)/);
        const status = statusMatch ? parseInt(statusMatch[1], 10) : 500;
        return {
          type: 'api_error',
          status,
          message: `Errore API Ollama: ${error.message}`,
        };
      }
      if (error.message.includes('Invalid response')) {
        return {
          type: 'invalid_response',
          message: error.message,
        };
      }
      return {
        type: 'network',
        message: error.message,
      };
    }

    return {
      type: 'unknown',
      message: 'Errore sconosciuto durante la comunicazione con Ollama',
    };
  }
}
