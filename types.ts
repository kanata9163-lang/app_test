
export interface Post {
  id: string;
  imageUrl: string;
  caption: string;
  hashtags: string[];
  status: 'pending' | 'generating' | 'done' | 'error';
  prompt: string;
  imageText?: string; // テキスト情報を保持
}

export interface GeneratorState {
  theme: string;
  count: number;
  referenceImages: string[]; // base64 strings
  isGenerating: boolean;
  posts: Post[];
  progress: number;
}

export enum ModelName {
  TEXT = 'gemini-3-pro-preview',
  IMAGE = 'gemini-3-pro-image-preview'
}
