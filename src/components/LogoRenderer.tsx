import React, { useRef } from 'react';
import { LogoSettings } from '../types';
import { FONT_PRESETS } from '../constants';

interface LogoRendererProps {
  settings: LogoSettings;
  className?: string;
  isInteractive?: boolean;
}

export default function LogoRenderer({
  settings,
  className = '',
  isInteractive = false,
}: LogoRendererProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Retrieve current font details
  const activeFont = FONT_PRESETS.find((f) => f.id === settings.fontFamily) || FONT_PRESETS[0];

  // Map settings to font weights
  const getFontWeightClass = (weight: string) => {
    switch (weight) {
      case '300': return 'font-light';
      case '400': return 'font-normal';
      case '500': return 'font-medium';
      case '600': return 'font-semibold';
      case '700': return 'font-bold';
      case '800': return 'font-extrabold';
      default: return 'font-semibold';
    }
  };

  const textTransformClass = settings.uppercase ? 'uppercase' : '';

  // Custom O vector dimensions and rendering helper
  // Draw the customized O ring with the lightbulb centered inside
  const renderCustomO = (sizeEm: number = 1) => {
    const strokeAmt = settings.oStrokeWidth;
    const bulbScale = settings.bulbScale;
    const offsetAmt = settings.bulbOffsetY;

    // Outer circle parameters
    const cx = 50;
    const cy = 50;
    // Outer circle radius is 40
    // Inside O, lightbulb coordinates: center (50, 43)

    return (
      <svg
        id="edison-custom-o-element"
        viewBox="0 0 100 100"
        className="inline-block flex-shrink-0 select-none pointer-events-none transition-transform duration-300"
        style={{
          width: `${sizeEm}em`,
          height: `${sizeEm}em`,
          transform: `scale(${settings.oScale})`,
          overflow: 'visible',
        }}
      >
        <defs>
          {settings.dotGlow && (
            <filter id="glow-filter" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          )}
          {settings.bulbStyle === 'glow' && (
            <filter id="bulb-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="5" result="blur-heavy" />
              <feGaussianBlur stdDeviation="2" result="blur-soft" />
              <feMerge>
                <feMergeNode in="blur-heavy" />
                <feMergeNode in="blur-soft" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          )}
        </defs>

        {/* The Outer "O" Circle */}
        <circle
          cx={cx}
          cy={cy}
          r={40}
          fill="none"
          stroke={settings.oColor}
          strokeWidth={strokeAmt}
          className="transition-colors duration-300"
        />

        {/* Embedded Lightbulb */}
        <g 
          transform={`translate(0, ${offsetAmt}) scale(${bulbScale})`} 
          style={{ transformOrigin: '50px 48px' }}
          className="transition-all duration-300"
        >
          {/* Bulb Dome Glass Outline / Fill */}
          <path
            d="M34,44 C34,35.16 41.16,28 50,28 C58.84,28 66,35.16 66,44 C66,49.8 62.8,54.5 59.5,57.8 C58,59.3 57.2,61.6 57.2,63.8 L57.2,65.5 L42.8,65.5 L42.8,63.8 C42.8,61.6 42,59.3 40.5,57.8 C37.2,54.5 34,49.8 34,44 Z"
            fill={settings.bulbStyle === 'filled' ? settings.bulbStrokeColor : settings.bulbFillColor}
            stroke={settings.bulbStrokeColor}
            strokeWidth={settings.bulbStrokeWidth}
            filter={settings.bulbStyle === 'glow' ? 'url(#bulb-glow)' : undefined}
            className="transition-all duration-300"
          />

          {/* Screw Base Thread Contact */}
          {(settings.bulbStyle === 'outline' || settings.bulbStyle === 'filled' || settings.bulbStyle === 'glow') && (
            <path
              d="M44.5,66.5 L55.5,66.5 C56.3,66.5 57,67 57,67.8 L57,69.5 C57,70.3 56.3,71 55.5,71 L44.5,71 C43.7,71 43,70.3 43,69.5 L43,67.8 C43,67 43.7,66.5 44.5,66.5 Z"
              fill={settings.bulbStrokeColor}
              className="transition-colors duration-300"
            />
          )}

          {/* Bottom thread contact tip */}
          {(settings.bulbStyle === 'outline' || settings.bulbStyle === 'filled' || settings.bulbStyle === 'glow') && (
            <path
              d="M47,72.5 L53,72.5 C53.5,72.5 54,72.9 54,73.4 L53.5,75 C53,76 47,76 46.5,75 L46,73.4 C46,72.9 46.5,72.5 47,72.5 Z"
              fill={settings.bulbStrokeColor}
              className="opacity-90 transition-colors duration-300"
            />
          )}

          {/* Inner 3-Dot Filament */}
          {settings.showDots && (
            <g id="bulb-filament-dots">
              {/* Top Filament Dot (Orange by default) */}
              <circle
                cx={50}
                cy={36}
                r={settings.dotSize}
                fill={settings.dotTopColor}
                filter={settings.dotGlow ? 'url(#glow-filter)' : undefined}
                className="transition-all duration-300"
                style={{ transformOrigin: '50%; 36%' }}
              />
              {/* Middle Filament Dot (Green by default) */}
              <circle
                cx={50}
                cy={45}
                r={settings.dotSize}
                fill={settings.dotMiddleColor}
                filter={settings.dotGlow ? 'url(#glow-filter)' : undefined}
                className="transition-all duration-300"
                style={{ transformOrigin: '50% 45%' }}
              />
              {/* Bottom Filament Dot (Blue by default) */}
              <circle
                cx={50}
                cy={54}
                r={settings.dotSize}
                fill={settings.dotBottomColor}
                filter={settings.dotGlow ? 'url(#glow-filter)' : undefined}
                className="transition-all duration-300"
                style={{ transformOrigin: '50% 54%' }}
              />
            </g>
          )}
        </g>
      </svg>
    );
  };

  // Compile full SVG code for export
  // Beautiful standalone SVG with paths converted, ensuring total portable compatibility
  const compileCleanSVG = (): string => {
    // Generate inline SVG tag matching exactly.
    // We can embedded standard Google Font stylesheet link so it renders perfectly inside standard vector viewers like browsers and Figma!
    const fontLink = `<style>
      @import url('https://fonts.googleapis.com/css2?family=Comfortaa:wght@400;500;600;700&amp;family=Fredoka:wght@600;700&amp;family=Montserrat:wght@600;700;800&amp;family=Outfit:wght@600;700;800&amp;family=Quicksand:wght@600;700&amp;family=Space+Grotesk:wght@600;700&amp;display=swap');
      
      .svg-font-style {
        font-family: '${activeFont.name.split(' ')[0]}', sans-serif;
        font-weight: ${settings.fontWeight};
        letter-spacing: ${settings.letterSpacing}em;
      }
      .svg-tagline-style {
        font-family: ${
          settings.taglineFont === 'mono' ? '"JetBrains Mono", monospace' :
          settings.taglineFont === 'space' ? '"Space Grotesk", sans-serif' :
          settings.taglineFont === 'montserrat' ? '"Montserrat", sans-serif' :
          '"Inter", sans-serif'
        };
        letter-spacing: ${settings.taglineSpacing}em;
      }
    </style>`;

    const oPadding = 12; // horizontal margin around O
    
    // We'll calculate a bounding viewbox that keeps text beautifully centered.
    // Standard size scale is 80px font.
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 300" width="100%" height="100%" style="background-color: ${settings.backgroundColor}">
      <defs>
        ${fontLink}
        ${settings.dotGlow ? `
        <filter id="svg-dot-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>` : ''}
        ${settings.bulbStyle === 'glow' ? `
        <filter id="svg-bulb-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="5" result="blur-heavy" />
          <feGaussianBlur stdDeviation="2" result="blur-soft" />
          <feMerge>
            <feMergeNode in="blur-heavy" />
            <feMergeNode in="blur-soft" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>` : ''}
      </defs>

      <!-- Main Logo Group -->
      <g transform="translate(500, 130)" text-anchor="middle">
        <!-- Render entire brand typography with exact nested structures -->
        <text class="svg-font-style" fill="${settings.primaryColor}" font-size="80" y="24" text-anchor="middle">
          <!-- Left Text: EDIS -->
          <tspan dx="0">${settings.textLeft}</tspan>
          
          <!-- We leave space using empty tspan for custom 'O' -->
          <tspan dx="${70 * settings.oScale}">${settings.textRight}</tspan>
          
          ${settings.showAmp ? `<tspan dx="${settings.wordGap * 80}" fill="${settings.ampColor}">${settings.textAmp}</tspan>` : ''}
        </text>

        <!-- Positioned Emblem 'O' -->
        <!-- Translates to exact middle coordinates of spacing -->
        <g transform="translate(-188, -20) scale(${settings.oScale * 0.85}) dsd">
           <!-- Render identical paths as above -->
           <circle cx="50" cy="50" r="40" fill="none" stroke="${settings.oColor}" stroke-width="${settings.oStrokeWidth}" />
           
           <g transform="translate(0, ${settings.bulbOffsetY}) scale(${settings.bulbScale})" style="transform-origin: 50px 48px">
              <path d="M34,44 C34,35.16 41.16,28 50,28 C58.84,28 66,35.16 66,44 C66,49.8 62.8,54.5 59.5,57.8 C58,59.3 57.2,61.6 57.2,63.8 L57.2,65.5 L42.8,65.5 L42.8,63.8 C42.8,61.6 42,59.3 40.5,57.8 C37.2,54.5 34,49.8 34,44 Z" 
                    fill="${settings.bulbStyle === 'filled' ? settings.bulbStrokeColor : settings.bulbFillColor}" 
                    stroke="${settings.bulbStrokeColor}" 
                    stroke-width="${settings.bulbStrokeWidth}"
                    ${settings.bulbStyle === 'glow' ? 'filter="url(#svg-bulb-glow)"' : ''} />
              
              <path d="M44.5,66.5 L55.5,66.5 C56.3,66.5 57,67 57,67.8 L57,69.5 C57,70.3 56.3,71 55.5,71 L44.5,71 C43.7,71 43,70.3 43,69.5 L43,67.8 C43,67 43.7,66.5 44.5,66.5 Z" fill="${settings.bulbStrokeColor}" />
              
              <path d="M47,72.5 L53,72.5 C53.5,72.5 54,72.9 54,73.4 L53.5,75 C53,76 47,76 46.5,75 L46,73.4 C46,72.9 46.5,72.5 47,72.5 Z" fill="${settings.bulbStrokeColor}" opacity="0.9" />

              ${settings.showDots ? `
              <circle cx="50" cy="36" r="${settings.dotSize}" fill="${settings.dotTopColor}" ${settings.dotGlow ? 'filter="url(#svg-dot-glow)"' : ''} />
              <circle cx="50" cy="45" r="${settings.dotSize}" fill="${settings.dotMiddleColor}" ${settings.dotGlow ? 'filter="url(#svg-dot-glow)"' : ''} />
              <circle cx="50" cy="54" r="${settings.dotSize}" fill="${settings.dotBottomColor}" ${settings.dotGlow ? 'filter="url(#svg-dot-glow)"' : ''} />
              ` : ''}
           </g>
        </g>
      </g>

      <!-- Tagline Sub-group -->
      ${settings.showTagline ? `
      <g transform="translate(500, 230)" text-anchor="middle">
        <text class="svg-tagline-style" fill="${settings.taglineColor}" font-size="${settings.taglineFontSize}" font-weight="500" text-transform="uppercase">
          ${settings.taglineText}
        </text>
      </g>
      ` : ''}
    </svg>`;
  };

  // Expose function for parents to trigger SVG downloads
  React.useEffect(() => {
    if (isInteractive && (window as any)) {
      (window as any).getCompiledSvgMarkup = () => compileCleanSVG();
    }
  }, [settings, isInteractive]);

  return (
    <div 
      ref={containerRef}
      className={`logo-contain relative w-full h-full flex flex-col items-center justify-center transition-all duration-300 overflow-hidden ${className}`}
      style={{ backgroundColor: settings.backgroundColor }}
    >
      {/* Decorative Grid Overlay if checked */}
      {settings.showGrid && (
        <div className="absolute inset-0 pointer-events-none opacity-10 mix-blend-difference select-none">
          <div 
            className="w-full h-full"
            style={{
              backgroundImage: `
                linear-gradient(to right, rgba(148, 163, 184, 0.5) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(148, 163, 184, 0.5) 1px, transparent 1px)
              `,
              backgroundSize: '24px 24px',
            }}
          />
        </div>
      )}

      {/* Main Interactive Flexbox Renderer (Handles fluid resizing flawlessly) */}
      <div className="flex flex-col items-center justify-center text-center p-6 select-none max-w-full z-10">
        {/* Core Logo Wordmark Row */}
        <div 
          className={`flex items-center justify-center flex-wrap ${activeFont.class} ${getFontWeightClass(settings.fontWeight)} ${textTransformClass} whitespace-nowrap`}
          style={{
            fontSize: `${settings.fontSize * 0.01}rem`,
            letterSpacing: `${settings.letterSpacing}em`,
            color: settings.primaryColor,
          }}
        >
          {/* Main Left word: "EDIS" */}
          <span className="transition-all duration-200">
            {settings.textLeft}
          </span>

          {/* Spliced O Emblem with Lightbulb */}
          {/* Negative margin adjustments based on font-family to pull it snuggly into the adjacent text */}
          <span 
            className="relative flex items-center justify-center"
            style={{
              width: '1.05em',
              height: '1.05em',
              marginLeft: settings.letterSpacing < 0.05 ? '-0.02em' : '-0.05em',
              marginRight: '-0.02em',
            }}
          >
            {renderCustomO(1.05)}
          </span>

          {/* Right characters suffix "N" & optional space & brand suffix "AMP" */}
          <div className="flex items-center inline-flex">
            <span className="transition-all duration-200">
              {settings.textRight}
            </span>

            {settings.showAmp && (
              <span 
                className="transition-all duration-200"
                style={{ 
                  marginLeft: `${settings.wordGap}em`,
                  color: settings.ampColor 
                }}
              >
                {settings.textAmp}
              </span>
            )}
          </div>
        </div>

        {/* Tagline Box */}
        {settings.showTagline && (
          <div 
            className="flex items-center justify-center max-w-full transition-all duration-300"
            style={{
              marginTop: `${settings.taglineGap}px`,
            }}
          >
            {settings.showTaglineBars && (
              <span 
                className="hidden md:inline-block h-[2px] w-8 mr-4 rounded-full transition-colors duration-300"
                style={{ backgroundColor: settings.taglineBarColor }}
              />
            )}

            <span 
              className={`text-center break-words font-medium antialiased uppercase leading-relaxed max-w-2xl
                ${settings.taglineFont === 'mono' ? 'font-mono' : ''}
                ${settings.taglineFont === 'space' ? 'font-space font-semibold' : ''}
                ${settings.taglineFont === 'montserrat' ? 'font-montserrat font-bold' : 'font-sans'}
              `}
              style={{
                fontSize: `${settings.taglineFontSize}px`,
                letterSpacing: `${settings.taglineSpacing}em`,
                color: settings.taglineColor,
              }}
            >
              {settings.taglineText}
            </span>

            {settings.showTaglineBars && (
              <span 
                className="hidden md:inline-block h-[2px] w-8 ml-4 rounded-full transition-colors duration-300"
                style={{ backgroundColor: settings.taglineBarColor }}
              />
            )}
          </div>
        )}
      </div>

      {/* Decorative Brand Sign-off for professional finish */}
      <div className="absolute top-4 right-4 pointer-events-none select-none opacity-20 font-mono text-[9px] uppercase tracking-widest flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
        Vector High Fidelity
      </div>
    </div>
  );
}
