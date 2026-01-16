
export interface StyleCategory {
  name: string;
  items: string[];
}

export interface PromptState {
  subject: string;
  negative: string;
  selectedStyles: string[];
  aspectRatio: string;
}

export interface HistoryItem {
  id: string;
  prompt: string;
  negative: string;
  timestamp: string;
  aspectRatio: string;
  selectedStyles: string[];
  imageUrls?: string[]; // Array para múltiplas miniaturas
  videoUrl?: string;    // URL para vídeo se for o caso
  isFavorite?: boolean;
}

export interface SavedPrompt {
  id: string;
  name: string;
  subject: string;
  selectedStyles: string[];
  negativePrompt: string;
  aspectRatio: AspectRatio;
  timestamp: string;
}

export type AspectRatio = '1:1' | '16:9' | '9:16' | '4:3' | '3:4' | '21:9';
export type VideoDuration = 'short' | 'long';
