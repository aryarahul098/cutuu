export type PageState = 'intro' | 'poetry' | 'garden';

export interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
}