// Core types for the website generator
export interface WebsiteComponents {
  html: string;
  css: string;
  js?: string;
}

export interface WebsiteGenerator {
  generateHTML(prompt: string, model?: string): Promise<string>;
  generateCSS(prompt: string, model?: string): Promise<string>;
  generateJS(prompt: string, model?: string): Promise<string>;
  generateWebsite(prompt: string, includeJs?: boolean, model?: string): Promise<string>;
  getAvailableModels(): string[];
}

export interface LLMConfig {
  apiKey?: string;
  model?: string;
  maxTokens?: number;
  temperature?: number;
}
