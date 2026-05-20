"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createReactComponentPrompt = void 0;
const COMPONENT_TEMPLATE = `Crea un componente React in TypeScript.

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
`;
function createReactComponentPrompt(componentDescription) {
    return COMPONENT_TEMPLATE + componentDescription;
}
exports.createReactComponentPrompt = createReactComponentPrompt;
//# sourceMappingURL=prompts.js.map