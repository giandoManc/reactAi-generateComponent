"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.askOllama = void 0;
const OLLAMA_CONFIG = {
    url: "http://localhost:11434/api/chat",
    timeout: 120000,
    model: "codellama",
    temperature: 0.2,
    num_predict: 800,
    systemPrompt: "Sei un senior frontend engineer. Genera solo codice React TypeScript valido. Non aggiungere spiegazioni."
};
const CODE_BLOCK_REGEX = /```(?:tsx|ts|typescript|jsx|javascript)?/gi;
const LANGUAGE_PREFIX_REGEX = /^(?:typescript|tsx|ts)\s*/i;
async function askOllama(prompt) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), OLLAMA_CONFIG.timeout);
    try {
        const response = await fetch(OLLAMA_CONFIG.url, {
            method: "POST",
            signal: controller.signal,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                model: OLLAMA_CONFIG.model,
                stream: false,
                options: {
                    temperature: OLLAMA_CONFIG.temperature,
                    num_predict: OLLAMA_CONFIG.num_predict
                },
                messages: [
                    { role: "system", content: OLLAMA_CONFIG.systemPrompt },
                    { role: "user", content: prompt }
                ]
            })
        });
        if (!response.ok) {
            throw new Error(`Errore Ollama: ${response.status}`);
        }
        const data = (await response.json());
        const content = data.message?.content;
        if (!content) {
            throw new Error("Ollama ha risposto, ma non ha restituito codice.");
        }
        return cleanCode(content);
    }
    catch (error) {
        if (error instanceof Error && error.name === "AbortError") {
            throw new Error("Ollama non ha risposto entro 120 secondi.");
        }
        throw error;
    }
    finally {
        clearTimeout(timeout);
    }
}
exports.askOllama = askOllama;
function cleanCode(text) {
    return text
        .replace(CODE_BLOCK_REGEX, "")
        .replace(LANGUAGE_PREFIX_REGEX, "")
        .trim();
}
//# sourceMappingURL=ollamaClient.js.map