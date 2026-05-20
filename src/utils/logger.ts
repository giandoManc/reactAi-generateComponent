export class Logger {
  private context: string;
  private debugMode: boolean;

  constructor(context: string, debugMode = false) {
    this.context = context;
    this.debugMode = debugMode;
  }

  debug(message: string, data?: unknown): void {
    if (this.debugMode) {
      console.log(`[DEBUG] [${this.context}] ${message}`, data);
    }
  }

  info(message: string, data?: unknown): void {
    console.log(`[INFO] [${this.context}] ${message}`, data);
  }

  warn(message: string, data?: unknown): void {
    console.warn(`[WARN] [${this.context}] ${message}`, data);
  }

  error(message: string, error?: unknown): void {
    console.error(`[ERROR] [${this.context}] ${message}`, error);
  }

  setDebugMode(enabled: boolean): void {
    this.debugMode = enabled;
  }
}
