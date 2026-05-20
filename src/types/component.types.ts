export interface ComponentInput {
  description: string;
  fileName: string;
}

export interface GeneratedComponent {
  code: string;
  fileName: string;
  path: string;
}

export interface ComponentValidationResult {
  isValid: boolean;
  errors: string[];
}

export type ComponentFileExtension = '.tsx' | '.ts';

export interface ComponentGenerationOptions {
  openAfterCreation?: boolean;
  showNotification?: boolean;
}
