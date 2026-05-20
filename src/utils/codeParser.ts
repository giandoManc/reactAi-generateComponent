import { Logger } from './logger';

const CODE_BLOCK_REGEX = /```(?:tsx|ts|typescript|jsx|javascript)?/gi;
const LANGUAGE_PREFIX_REGEX = /^(?:typescript|tsx|ts)\s*/i;

export class CodeParser {
  private logger: Logger;

  constructor(logger?: Logger) {
    this.logger = logger || new Logger('CodeParser');
  }

  cleanCode(text: string): string {
    let cleaned = text
      .replace(CODE_BLOCK_REGEX, '')
      .replace(LANGUAGE_PREFIX_REGEX, '')
      .trim();

    this.logger.debug('Code cleaned', {
      originalLength: text.length,
      cleanedLength: cleaned.length,
    });

    return cleaned;
  }

  extractExportStatements(code: string): string[] {
    const exportRegex = /^export\s+(?:default\s+)?(?:const|function|class)\s+(\w+)/gm;
    const matches = [];
    let match;

    while ((match = exportRegex.exec(code)) !== null) {
      matches.push(match[1]);
    }

    return matches;
  }

  hasTypeScript(code: string): boolean {
    return /:\s*(?:React\.FC|React\.ReactNode|HTMLAttributes|CSSProperties|string|number|boolean|any)/.test(
      code,
    );
  }
}
