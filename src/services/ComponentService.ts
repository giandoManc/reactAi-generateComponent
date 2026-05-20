import * as vscode from 'vscode';
import { ComponentInput, GeneratedComponent, ComponentValidationResult, ComponentFileExtension } from '../types/component.types';
import { OllamaService } from './OllamaService';
import { FileService } from './FileService';
import { CodeParser } from '../utils/codeParser';
import { Logger } from '../utils/logger';

export class ComponentService {
  private ollamaService: OllamaService;
  private fileService: FileService;
  private codeParser: CodeParser;
  private logger: Logger;

  constructor(
    ollamaService: OllamaService,
    fileService: FileService,
    logger?: Logger,
  ) {
    this.ollamaService = ollamaService;
    this.fileService = fileService;
    this.codeParser = new CodeParser(logger);
    this.logger = logger || new Logger('ComponentService');
  }

  async generateComponent(
    workspaceFolder: vscode.WorkspaceFolder,
    input: ComponentInput,
  ): Promise<GeneratedComponent> {
    this.logger.debug('Generating component', { fileName: input.fileName });

    const prompt = this.buildComponentPrompt(input.description);
    const rawCode = await this.ollamaService.generateCode(prompt);
    const cleanedCode = this.codeParser.cleanCode(rawCode);

    this.validateCode(cleanedCode);

    const component: GeneratedComponent = {
      code: cleanedCode,
      fileName: input.fileName,
      path: '',
    };

    component.path = await this.fileService.saveComponent(
      workspaceFolder,
      component,
    );

    this.logger.debug('Component generated successfully', { path: component.path });
    return component;
  }

  private buildComponentPrompt(description: string): string {
    const template = `Crea un componente React in TypeScript.

Requisiti:
- Usa React functional component
- Usa TypeScript
- Usa props tipizzate
- Usa Tailwind CSS se utile
- Non aggiungere spiegazioni
- Restituisci solo codice
- Non usare markdown
- Non usare blocchi \`\`\`
- Nome componente coerente con la descrizione

Descrizione componente:
${description}`;

    return template;
  }

  private validateCode(code: string): ComponentValidationResult {
    const errors: string[] = [];

    if (!code.includes('export')) {
      errors.push('Il codice non esporta nulla');
    }

    if (!code.includes('React') && !code.includes('react')) {
      errors.push('Il codice non sembra essere un componente React');
    }

    if (errors.length > 0) {
      this.logger.warn('Code validation warnings', errors);
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  }
}
