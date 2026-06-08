/**
 * Lollipop Design Tokens — TypeScript
 * Espelha as CSS custom properties de style.css
 */

export const colors = {
  lollipopPink: '#FF3D9A',
  lollipopViolet: '#7B3FF2',
  lollipopCyan: '#00F5D4',
  lollipopLemon: '#FFE566',
  lollipopCoral: '#FF6B6B',
  void950: '#050308',
  void900: '#0A0612',
  void800: '#14101F',
  void700: '#1E1830',
  textPrimary: '#F5F0FF',
  textSecondary: '#C4B8E0',
  textMuted: '#9B8FB5',
  success: '#00F5A0',
  warning: '#FFE566',
  error: '#FF4D6D',
  info: '#00C8FF',
} as const;

export const fonts = {
  display: "'Space Grotesk', system-ui, sans-serif",
  body: "'Inter', system-ui, sans-serif",
  mono: "'IBM Plex Mono', 'JetBrains Mono', monospace",
} as const;

export const typography = {
  xs: '0.75rem',
  sm: '0.875rem',
  base: '1rem',
  md: '1.125rem',
  lg: '1.25rem',
  xl: '1.5rem',
  '2xl': '1.875rem',
  '3xl': '2.25rem',
  '4xl': '3rem',
  '5xl': '3.75rem',
  '6xl': '4.5rem',
} as const;

export const brand = {
  name: 'Lollipop',
  slogan: 'Prompt. Build. Evolve.',
  tagline: 'Doce no visual, preciso no prompt.',
  emoji: '🍭',
  mascot: 'Lolli',
  description:
    'Engenharia de Prompt para Frameworks, Bibliotecas e Labs',
} as const;

export type Audience = 'all' | 'colegial' | 'graduacao' | 'tecnico' | 'especialista';

export interface Student {
  name: string;
  emoji: string;
  role: string;
  track: string;
  audience: Exclude<Audience, 'all'>;
}

export interface JourneyOption {
  id: string;
  emoji: string;
  label: string;
  desc: string;
}

export interface ApiEndpoint {
  method: 'GET' | 'POST' | 'PUT';
  path: string;
}
