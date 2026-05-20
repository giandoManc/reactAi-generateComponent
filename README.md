# React AI Component Generator

VS Code extension to generate React components using Ollama AI locally.

## Features

- 🤖 Generate React components with AI (powered by Ollama)
- ⚡ Works offline - runs locally on your machine
- 🎯 TypeScript support
- 🎨 Tailwind CSS ready
- ⚙️ Configurable Ollama settings

## Requirements

- VS Code 1.120.0+
- [Ollama](https://ollama.ai) installed and running locally
- A compatible model (e.g., `codellama`, `neural-chat`, etc.)

### Setup Ollama

1. Install Ollama from [ollama.ai](https://ollama.ai)
2. Pull a model: `ollama pull codellama`
3. Start Ollama: `ollama serve` (usually runs on `localhost:11434`)

## Installation

1. Install the extension from VS Code Marketplace
2. Open VS Code settings and configure Ollama URL/model if needed
3. Open the Command Palette (`Cmd+Shift+P` / `Ctrl+Shift+P`)
4. Run: **React AI: Generate Component**

## Usage

### Generate a Component

1. Run command **React AI: Generate Component**
2. Describe the component you want (e.g., "User profile card with avatar, name, and role")
3. Enter a filename (e.g., `UserCard.tsx`)
4. The component will be generated and opened in a new editor tab

The component is saved to `src/components/` in your workspace.

## Configuration

Open VS Code settings and search for "React AI Ollama" to configure:

- **URL**: Ollama API endpoint (default: `http://localhost:11434/api/chat`)
- **Model**: Ollama model to use (default: `codellama`)
- **Temperature**: Creativity level 0-1 (default: 0.2 - deterministic)
- **Timeout**: Request timeout in ms (default: 120000)
- **Max Tokens**: Maximum output tokens (default: 800)
- **System Prompt**: Custom system prompt for the AI

## Project Structure

```
src/
├── extension.ts           # VS Code extension entry point
├── commands/              # Command handlers
├── services/              # Business logic (Ollama, Component, File services)
├── types/                 # TypeScript type definitions
├── config/                # Configuration management
├── utils/                 # Utilities (Logger, ErrorHandler, CodeParser)
├── prompts/               # Prompt templates
└── constants/             # Constants
```

## Development

### Building

```bash
npm install
npm run compile
```

### Watch Mode

```bash
npm run watch
```

### Troubleshooting

**"Ollama not responding"**
- Ensure Ollama is running: `ollama serve`
- Check the configured URL in settings
- Verify your model is downloaded: `ollama list`

**"Request timeout"**
- Increase timeout in settings
- Ensure your system has enough resources
- Try with a smaller model

**"Invalid response"**
- Check Ollama logs for errors
- Verify the model is working: `ollama run codellama`
- Try a different model

## Architecture

### Services Layer
- **OllamaService**: Handles communication with Ollama API
- **ComponentService**: Generates components using prompts
- **FileService**: Manages file creation and opening

### Utilities
- **Logger**: Debug logging with context
- **ErrorHandler**: User-friendly error messages
- **CodeParser**: Code cleaning and validation

### Type Safety
- Complete TypeScript interfaces for Ollama API
- Component generation types
- Union types for error handling

## Future Features

- [ ] Multiple component templates
- [ ] Test generation
- [ ] Component documentation
- [ ] Custom prompt templates
- [ ] Batch component generation
- [ ] Component preview

## License

MIT
