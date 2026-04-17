export interface HackerNewsItem {
    id: number;
    title: string;
    url?: string;        
    by: string;
    score: number;
    time: number;        
    type: string;        
  }
  
  export interface Article {
    id: number;
    title: string;
    url: string;          
    author: string;       
    score: number;
    time: number;
    domain: string;       
  }
  
  export type SortOption = 'score' | 'time';
  