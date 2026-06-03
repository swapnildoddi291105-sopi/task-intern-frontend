export interface Course {
  id: string;
  title: string;
  progress: number;
  icon_name: string;
  created_at: string;
}

// Explicit type export to force TypeScript to recognize this file as an isolated module
export type DatabaseModuleMarker = true;