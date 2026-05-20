"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deactivate = exports.activate = void 0;
const vscode = require("vscode");
const ollamaClient_1 = require("./ollamaClient");
const prompts_1 = require("./prompts");
function activate(context) {
    const disposable = vscode.commands.registerCommand("reactAi.generateComponent", async () => {
        try {
            const input = await getComponentInput();
            if (!input)
                return;
            const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
            if (!workspaceFolder) {
                vscode.window.showErrorMessage("Apri prima una cartella progetto.");
                return;
            }
            await vscode.window.withProgress({
                location: vscode.ProgressLocation.Notification,
                title: "Genero componente React con Ollama...",
                cancellable: false
            }, async () => {
                const prompt = (0, prompts_1.createReactComponentPrompt)(input.description);
                const code = await (0, ollamaClient_1.askOllama)(prompt);
                await saveComponent(code, input.fileName, workspaceFolder);
                vscode.window.showInformationMessage(`✅ Componente creato: src/components/${input.fileName}`);
            });
        }
        catch (error) {
            vscode.window.showErrorMessage(error instanceof Error ? error.message : "Errore sconosciuto");
        }
    });
    context.subscriptions.push(disposable);
}
exports.activate = activate;
async function getComponentInput() {
    const description = await vscode.window.showInputBox({
        prompt: "Descrivi il componente React da creare",
        placeHolder: "Esempio: card profilo utente con avatar, nome, ruolo e bottone",
        validateInput: (value) => value.trim() ? null : "La descrizione non può essere vuota"
    });
    if (!description) {
        vscode.window.showWarningMessage("Nessuna descrizione inserita.");
        return null;
    }
    const fileName = await vscode.window.showInputBox({
        prompt: "Nome del file",
        placeHolder: "Esempio: UserCard.tsx",
        validateInput: (value) => {
            if (!value.trim())
                return "Il nome del file non può essere vuoto";
            if (!value.endsWith(".tsx") && !value.endsWith(".ts")) {
                return "Il file deve avere estensione .tsx o .ts";
            }
            return null;
        }
    });
    if (!fileName) {
        vscode.window.showWarningMessage("Nome file non inserito.");
        return null;
    }
    return { description, fileName };
}
async function saveComponent(code, fileName, workspaceFolder) {
    const componentsFolderUri = vscode.Uri.joinPath(workspaceFolder.uri, "src", "components");
    await vscode.workspace.fs.createDirectory(componentsFolderUri);
    const fileUri = vscode.Uri.joinPath(componentsFolderUri, fileName);
    await vscode.workspace.fs.writeFile(fileUri, new TextEncoder().encode(code));
    const document = await vscode.workspace.openTextDocument(fileUri);
    await vscode.window.showTextDocument(document);
}
function deactivate() { }
exports.deactivate = deactivate;
//# sourceMappingURL=extension.js.map