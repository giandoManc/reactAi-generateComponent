import * as vscode from 'vscode';
import { OllamaService } from '../services/OllamaService';
import { ComponentService } from '../services/ComponentService';
import { FileService } from '../services/FileService';
import { OllamaConfigService } from '../config/ollama.config';
import { EXTENSION_CONFIG, MESSAGES } from '../config/extension.config';
import { ErrorHandler } from '../utils/errorHandler';
import { Logger } from '../utils/logger';
import { ComponentInput } from '../types/component.types';

export class GenerateComponentCommand {
  private logger: Logger;

  constructor(logger?: Logger) {
    this.logger = logger || new Logger('GenerateComponentCommand');
  }

  async execute(): Promise<void> {
    try {
      const input = await this.getComponentInput();
      if (!input) return;

      const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
      if (!workspaceFolder) {
        vscode.window.showErrorMessage(MESSAGES.errors.noFolder);
        return;
      }

      await vscode.window.withProgress(
        {
          location: vscode.ProgressLocation.Notification,
          title: MESSAGES.info.generatingComponent,
          cancellable: false,
        },
        async () => {
          await this.generateAndSaveComponent(input, workspaceFolder);
        },
      );

      vscode.window.showInformationMessage(MESSAGES.info.componentCreated(input.fileName));
    } catch (error) {
      this.handleError(error);
    }
  }

  private async generateAndSaveComponent(
    input: ComponentInput,
    workspaceFolder: vscode.WorkspaceFolder,
  ): Promise<void> {
    const ollamaConfig = OllamaConfigService.getConfig();
    const ollamaService = new OllamaService(ollamaConfig, this.logger);
    const fileService = new FileService(this.logger);
    const componentService = new ComponentService(ollamaService, fileService, this.logger);

    const component = await componentService.generateComponent(workspaceFolder, input);
    await fileService.openFile(component.path);
  }

  private async getComponentInput(): Promise<ComponentInput | null> {
    const description = await vscode.window.showInputBox({
      prompt: MESSAGES.prompts.componentDescription,
      placeHolder: MESSAGES.prompts.componentDescriptionPlaceholder,
      validateInput: (value) =>
        value.trim() ? null : MESSAGES.errors.noDescription,
    });

    if (!description) {
      vscode.window.showWarningMessage(MESSAGES.warnings.noDescription);
      return null;
    }

    const fileName = await vscode.window.showInputBox({
      prompt: MESSAGES.prompts.fileName,
      placeHolder: MESSAGES.prompts.fileNamePlaceholder,
      validateInput: (value) => {
        if (!value.trim()) return MESSAGES.errors.noFileName;
        if (!value.endsWith('.tsx') && !value.endsWith('.ts')) {
          return MESSAGES.errors.invalidFileExtension;
        }
        return null;
      },
    });

    if (!fileName) {
      vscode.window.showWarningMessage(MESSAGES.warnings.noFileName);
      return null;
    }

    return { description, fileName };
  }

  private handleError(error: unknown): void {
    this.logger.error('Command execution failed', error);

    if (error instanceof Error) {
      const ollamaError = {
        type: error.message.includes('timeout')
          ? 'timeout'
          : error.message.includes('HTTP')
            ? 'api_error'
            : 'network',
        message: error.message,
        status: 500,
      };

      const formatted = ErrorHandler.formatError(ollamaError as any);
      vscode.window.showErrorMessage(formatted);
    } else {
      vscode.window.showErrorMessage('Errore sconosciuto');
    }
  }
}
