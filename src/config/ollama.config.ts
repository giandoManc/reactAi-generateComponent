import * as vscode from 'vscode';
import { OllamaConfig } from '../types/ollama.types';

const DEFAULT_OLLAMA_CONFIG: OllamaConfig = {
  url: 'http://localhost:11434/api/chat',
  timeout: 120000,
  model: 'codellama',
  temperature: 0.2,
  num_predict: 800,
  systemPrompt:
    'Sei un senior frontend engineer. Genera solo codice React TypeScript valido. Non aggiungere spiegazioni.',
};

export class OllamaConfigService {
  static getConfig(): OllamaConfig {
    const config = vscode.workspace.getConfiguration('reactAi.ollama');

    return {
      url: config.get('url') || DEFAULT_OLLAMA_CONFIG.url,
      timeout: config.get('timeout') || DEFAULT_OLLAMA_CONFIG.timeout,
      model: config.get('model') || DEFAULT_OLLAMA_CONFIG.model,
      temperature: config.get('temperature') || DEFAULT_OLLAMA_CONFIG.temperature,
      num_predict: config.get('num_predict') || DEFAULT_OLLAMA_CONFIG.num_predict,
      systemPrompt: config.get('systemPrompt') || DEFAULT_OLLAMA_CONFIG.systemPrompt,
    };
  }

  static getDefaults(): OllamaConfig {
    return DEFAULT_OLLAMA_CONFIG;
  }
}
