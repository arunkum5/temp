import { ThemePreset, FontPreset, LogoSettings } from './types';

export const THEME_PRESETS: ThemePreset[] = [
  {
    name: 'edison-classic',
    label: 'Edison Classic Blue',
    description: 'Deep navy background with high-contrast white text, matching the original brand aesthetic perfectly.',
    backgroundColor: '#0F1E36', // Deep navy
    primaryColor: '#FFFFFF', // Pure white
    ampColor: '#FFFFFF',
    oColor: '#FFFFFF',
    bulbStrokeColor: '#FFFFFF',
    bulbFillColor: 'transparent',
    dotTopColor: '#FF6B00', // Orange-red
    dotMiddleColor: '#00E396', // Electric green
    dotBottomColor: '#0052FF', // Electric blue
    taglineColor: '#ECEFF1',
    taglineBarColor: '#FF6B00',
    isDark: true
  },
  {
    name: 'amber-glow',
    label: 'Warm Amber Glow',
    description: 'An elegant dark charcoal style with rich gold, orange and amber lighting accents.',
    backgroundColor: '#121212', // Obsidian charcoal
    primaryColor: '#F3F4F6', // Soft white
    ampColor: '#FBBF24', // Amber
    oColor: '#FBBF24',
    bulbStrokeColor: '#F59E0B',
    bulbFillColor: 'rgba(245, 158, 11, 0.08)',
    dotTopColor: '#EF4444', // Warm red
    dotMiddleColor: '#F59E0B', // Amber
    dotBottomColor: '#FBBF24', // Light amber
    taglineColor: '#9CA3AF',
    taglineBarColor: '#F59E0B',
    isDark: true
  },
  {
    name: 'minimal-light',
    label: 'Minimalist Studio Light',
    description: 'A crisp, modern light design featuring deep charcoal text and electric neon dots.',
    backgroundColor: '#FAFLFC', // Off-white
    primaryColor: '#1E293B', // Slate 800
    ampColor: '#0F172A', // Slate 900
    oColor: '#1E293B',
    bulbStrokeColor: '#334155',
    bulbFillColor: 'rgba(51, 65, 85, 0.03)',
    dotTopColor: '#FF3B30', // iOS red
    dotMiddleColor: '#34C759', // iOS green
    dotBottomColor: '#007AFF', // iOS blue
    taglineColor: '#64748B',
    taglineBarColor: '#1E293B',
    isDark: false
  },
  {
    name: 'neon-cyber',
    label: 'Cyber Electric Green',
    description: 'High-visibility cyber-punk inspired theme with toxic green and glowing elements.',
    backgroundColor: '#05070B',
    primaryColor: '#00FF66', // Cyber green
    ampColor: '#FFFFFF',
    oColor: '#00FF66',
    bulbStrokeColor: '#00FF66',
    bulbFillColor: 'rgba(0, 255, 102, 0.05)',
    dotTopColor: '#00FF66',
    dotMiddleColor: '#00FFFF',
    dotBottomColor: '#FFFF00',
    taglineColor: '#A7F3D0',
    taglineBarColor: '#00FF66',
    isDark: true
  },
  {
    name: 'copper-slate',
    label: 'Slate & Copper Metallic',
    description: 'An industrial style using cool business slates paired with refined copper metallic look.',
    backgroundColor: '#1E293B', // Slate 800
    primaryColor: '#F8FAFC',
    ampColor: '#FB923C', // Copper orange
    oColor: '#F8FAFC',
    bulbStrokeColor: '#FB923C',
    bulbFillColor: 'rgba(251, 146, 60, 0.05)',
    dotTopColor: '#FB923C',
    dotMiddleColor: '#FED7AA',
    dotBottomColor: '#FDBA74',
    taglineColor: '#94A3B8',
    taglineBarColor: '#FB923C',
    isDark: true
  }
];

export const FONT_PRESETS: FontPreset[] = [
  {
    id: 'fredoka',
    name: 'Fredoka Rounded',
    class: 'font-fredoka',
    style: 'font-family: "Fredoka", sans-serif;'
  },
  {
    id: 'quicksand',
    name: 'Quicksand Modern',
    class: 'font-quicksand',
    style: 'font-family: "Quicksand", sans-serif;'
  },
  {
    id: 'comfortaa',
    name: 'Comfortaa Geometry',
    class: 'font-comfortaa',
    style: 'font-family: "Comfortaa", sans-serif;'
  },
  {
    id: 'outfit',
    name: 'Outfit Geometric',
    class: 'font-outfit',
    style: 'font-family: "Outfit", sans-serif;'
  },
  {
    id: 'montserrat',
    name: 'Montserrat Corporate',
    class: 'font-montserrat',
    style: 'font-family: "Montserrat", sans-serif;'
  },
  {
    id: 'space',
    name: 'Space Tech',
    class: 'font-space',
    style: 'font-family: "Space Grotesk", sans-serif;'
  }
];

export const DEFAULT_LOGO_SETTINGS: LogoSettings = {
  // Brand Text
  textLeft: 'EDIS',
  textRight: 'N',
  textAmp: 'AMP',
  showAmp: true,
  uppercase: true,
  
  // Styling
  primaryColor: '#FFFFFF',
  ampColor: '#FFFFFF',
  fontFamily: 'fredoka',
  fontWeight: '600',
  fontSize: 100, // standard base view
  letterSpacing: 0.08,
  wordGap: 0.6,
  
  // Custom O & Bulb
  oColor: '#FFFFFF',
  oStrokeWidth: 14, // thick stroke
  oScale: 0.98, // slight offset to match text thickness perfectly
  
  bulbStyle: 'glow',
  bulbFillColor: 'transparent',
  bulbStrokeColor: '#FFFFFF',
  bulbStrokeWidth: 2,
  bulbScale: 1.0,
  bulbOffsetY: 0,
  
  // Filament dots
  showDots: true,
  dotSize: 3.5,
  dotSpacing: 7.5,
  dotTopColor: '#FF6B00',
  dotMiddleColor: '#00E396',
  dotBottomColor: '#0052FF',
  dotGlow: true,
  
  // Tagline
  showTagline: true,
  taglineText: 'LED LIGHTS | HVLS FANS | HT & LT ELECTRICAL WORKS',
  taglineColor: '#ECEFF1',
  taglineFont: 'sans',
  taglineFontSize: 13,
  taglineSpacing: 0.16,
  taglineGap: 18,
  showTaglineBars: false,
  taglineBarColor: '#FF6B00',
  
  // Canvas Settings
  backgroundColor: '#0F1E36',
  showGrid: false,
  themePresetName: 'edison-classic'
};
