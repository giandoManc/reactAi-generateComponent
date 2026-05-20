export interface OllamaMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface OllamaRequestOptions {
  temperature: number;
  num_predict: number;
}

export interface OllamaChatRequest {
  model: string;
  stream: boolean;
  messages: OllamaMessage[];
  options: OllamaRequestOptions;
}

export interface OllamaChatResponse {
  model: string;
  created_at: string;
  message: {
    role: string;
    content: string;
  };
  done: boolean;
  total_duration?: number;
  load_duration?: number;
  prompt_eval_count?: number;
  prompt_eval_duration?: number;
  eval_count?: number;
  eval_duration?: number;
}

export interface OllamaConfig {
  url: string;
  timeout: number;
  model: string;
  temperature: number;
  num_predict: number;
  systemPrompt: string;
}

export type OllamaError = 
  | { type: 'network'; message: string }
  | { type: 'timeout'; message: string }
  | { type: 'invalid_response'; message: string }
  | { type: 'api_error'; status: number; message: string }
  | { type: 'unknown'; message: string };
