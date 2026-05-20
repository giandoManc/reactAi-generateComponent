export const EXTENSION_CONFIG = {
  name: 'reactAi',
  displayName: 'React AI Component Generator',
  commandId: 'reactAi.generateComponent',
  configScope: 'reactAi.ollama',
  defaultOutputDirectory: 'src/components',
};

export const MESSAGES = {
  errors: {
    noFolder: 'Apri prima una cartella progetto.',
    noDescription: 'La descrizione non può essere vuota',
    noFileName: 'Il nome del file non può essere vuoto',
    invalidFileExtension: 'Il file deve avere estensione .tsx o .ts',
  },
  prompts: {
    componentDescription: 'Descrivi il componente React da creare',
    componentDescriptionPlaceholder:
      'Esempio: card profilo utente con avatar, nome, ruolo e bottone',
    fileName: 'Nome del file',
    fileNamePlaceholder: 'Esempio: UserCard.tsx',
  },
  info: {
    generatingComponent: 'Genero componente React con Ollama...',
    componentCreated: (fileName: string) => `✅ Componente creato: src/components/${fileName}`,
  },
  warnings: {
    noDescription: 'Nessuna descrizione inserita.',
    noFileName: 'Nome file non inserito.',
  },
};
