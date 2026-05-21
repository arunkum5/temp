export interface LogoSettings {
  // Brand Text
  textLeft: string; // e.g. "EDIS"
  textRight: string; // e.g. "N"
  textAmp: string; // e.g. "AMP"
  showAmp: boolean;
  uppercase: boolean;
  
  // Styling & Typography
  primaryColor: string;
  ampColor: string;
  fontFamily: 'fredoka' | 'quicksand' | 'comfortaa' | 'outfit' | 'montserrat' | 'space';
  fontWeight: '300' | '400' | '500' | '600' | '700' | '800';
  fontSize: number; // in px for canvas, em for container
  letterSpacing: number; // em
  wordGap: number; // em, spacing between EDISON and AMP
  
  // Custom O & Embedded Bulb
  oColor: string;
  oStrokeWidth: number; // % of O radius
  oScale: number; // size multiplier for O
  
  bulbStyle: 'outline' | 'filled' | 'minimal' | 'glow';
  bulbFillColor: string;
  bulbStrokeColor: string;
  bulbStrokeWidth: number;
  bulbScale: number;
  bulbOffsetY: number; // translate y
  
  // Filament dots
  showDots: boolean;
  dotSize: number;
  dotSpacing: number;
  dotTopColor: string;
  dotMiddleColor: string;
  dotBottomColor: string;
  dotGlow: boolean;
  
  // Tagline
  showTagline: boolean;
  taglineText: string;
  taglineColor: string;
  taglineFont: 'sans' | 'mono' | 'space' | 'montserrat';
  taglineFontSize: number; // px
  taglineSpacing: number; // em spacing
  taglineGap: number; // margin top from logo
  showTaglineBars: boolean;
  taglineBarColor: string;

  // Render & Canvas Background
  backgroundColor: string;
  showGrid: boolean;
  themePresetName: string;
}

export interface ThemePreset {
  name: string;
  label: string;
  description: string;
  backgroundColor: string;
  primaryColor: string;
  ampColor: string;
  oColor: string;
  bulbStrokeColor: string;
  bulbFillColor: string;
  dotTopColor: string;
  dotMiddleColor: string;
  dotBottomColor: string;
  taglineColor: string;
  taglineBarColor: string;
  isDark: boolean;
}

export interface FontPreset {
  id: 'fredoka' | 'quicksand' | 'comfortaa' | 'outfit' | 'montserrat' | 'space';
  name: string;
  class: string;
  style: string;
}

export interface LogoDraft {
  id: string;
  name: string;
  updatedAt: string;
  settings: LogoSettings;
}

