// src/types/index.ts
export interface NavLink {
  path: string;
  label: string;
  icon: string;
}

export interface Theme {
  isDark: boolean;
  toggleTheme: () => void;
}

export interface BlogPost {
  title: string;
  link: string;
  pubDate: string;
  thumbnail?: string;
  description: string;
  tags?: string[];
  readingTime?: number;
  readCount?: number;
}
