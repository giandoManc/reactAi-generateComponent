import * as vscode from 'vscode';
import { GenerateComponentCommand } from './commands/generateComponent';
import { EXTENSION_CONFIG } from './config/extension.config';
import { Logger } from './utils/logger';

let logger: Logger;

export function activate(context: vscode.ExtensionContext): void {
  logger = new Logger('Extension');
  logger.info('Estensione React AI attivata');

  const generateComponentCommand = new GenerateComponentCommand(logger);
  const disposable = vscode.commands.registerCommand(
    EXTENSION_CONFIG.commandId,
    () => generateComponentCommand.execute(),
  );

  context.subscriptions.push(disposable);
}

export function deactivate(): void {
  logger?.info('Estensione React AI disattivata');
}