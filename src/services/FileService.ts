import * as vscode from 'vscode';
import { GeneratedComponent } from '../types/component.types';
import { Logger } from '../utils/logger';

export class FileService {
  private logger: Logger;

  constructor(logger?: Logger) {
    this.logger = logger || new Logger('FileService');
  }

  async saveComponent(
    workspaceFolder: vscode.WorkspaceFolder,
    component: GeneratedComponent,
  ): Promise<string> {
    const componentsFolderUri = vscode.Uri.joinPath(
      workspaceFolder.uri,
      'src',
      'components',
    );

    this.logger.debug('Creating components directory', {
      path: componentsFolderUri.fsPath,
    });

    try {
      await vscode.workspace.fs.createDirectory(componentsFolderUri);
    } catch (error) {
      this.logger.error('Failed to create directory', error);
      throw new Error(
        `Non riesco a creare la cartella src/components: ${
          error instanceof Error ? error.message : 'Errore sconosciuto'
        }`,
      );
    }

    const fileUri = vscode.Uri.joinPath(componentsFolderUri, component.fileName);

    this.logger.debug('Writing component file', {
      path: fileUri.fsPath,
    });

    try {
      await vscode.workspace.fs.writeFile(
        fileUri,
        new TextEncoder().encode(component.code),
      );
    } catch (error) {
      this.logger.error('Failed to write file', error);
      throw new Error(
        `Non riesco a scrivere il file: ${
          error instanceof Error ? error.message : 'Errore sconosciuto'
        }`,
      );
    }

    return fileUri.fsPath;
  }

  async openFile(filePath: string): Promise<void> {
    try {
      const fileUri = vscode.Uri.file(filePath);
      const document = await vscode.workspace.openTextDocument(fileUri);
      await vscode.window.showTextDocument(document);
      this.logger.debug('File opened', { path: filePath });
    } catch (error) {
      this.logger.error('Failed to open file', error);
      throw new Error(
        `Non riesco ad aprire il file: ${
          error instanceof Error ? error.message : 'Errore sconosciuto'
        }`,
      );
    }
  }
}
