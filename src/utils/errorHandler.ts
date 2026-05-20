import { OllamaError } from '../types/ollama.types';

export class ErrorHandler {
  static formatError(error: OllamaError): string {
    switch (error.type) {
      case 'timeout':
        return `⏱️ Timeout: ${error.message}. Verifica che Ollama sia in esecuzione e connettibile.`;
      case 'network':
        return `🔌 Errore di connessione: ${error.message}. Assicurati che Ollama sia avviato su localhost:11434`;
      case 'api_error':
        return `❌ Errore API (${error.status}): ${error.message}. Verifica la configurazione di Ollama.`;
      case 'invalid_response':
        return `⚠️ Risposta non valida: ${error.message}`;
      case 'unknown':
        return `❓ ${error.message}`;
      default:
        return 'Errore sconosciuto';
    }
  }

  static getDetailedError(error: OllamaError): string {
    const formatted = this.formatError(error);
    const details = `\n\nDettagli: ${JSON.stringify(error, null, 2)}`;
    return formatted + details;
  }
}
