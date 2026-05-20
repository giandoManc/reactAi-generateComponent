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

export function createReactComponentPrompt(componentDescription: string): string {
  return COMPONENT_TEMPLATE + componentDescription;
}
