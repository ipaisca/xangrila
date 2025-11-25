export type PostType = 'content' | 'countdown';
export type Phase = 'fase1' | 'fase2' | 'fase3';

export interface Post {
  date: string;
  format: string;
  theme: string;
  briefing: string;
  stories: string;
  phase: Phase;
  type: PostType;
}

export type TabID = 'overview' | 'all' | 'fase1' | 'fase2' | 'fase3';

export interface Tab {
  id: TabID;
  label: string;
}