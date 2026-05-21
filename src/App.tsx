import React, { useState, useEffect } from 'react';
import { LogoSettings, LogoDraft } from './types';
import { DEFAULT_LOGO_SETTINGS, FONT_PRESETS } from './constants';
import Header from './components/Header';
import LogoRenderer from './components/LogoRenderer';
import ControlPanel from './components/ControlPanel';
import MockupShowcase from './components/MockupShowcase';
import { 
  Lightbulb, 
  Grid, 
  Eye, 
  Download, 
  Layers, 
  Wind, 
  Flame, 
  Maximize2,
  Minimize2
} from 'lucide-react';

export default function App() {
  // Load session from localStorage on initial render safely
  const [settings, setSettings] = useState<LogoSettings>(() => {
    try {
      const persisted = localStorage.getItem('edison_amp_active_settings');
      if (persisted) {
        return { ...DEFAULT_LOGO_SETTINGS, ...JSON.parse(persisted) };
      }
    } catch (e) {
      console.warn('Failed to load active settings', e);
    }
    return DEFAULT_LOGO_SETTINGS;
  });

  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isFanSpinning, setIsFanSpinning] = useState(false);

  // Drafts library collection
  const [drafts, setDrafts] = useState<LogoDraft[]>(() => {
    try {
      const stored = localStorage.getItem('edison_amp_draft_library');
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.warn('Failed to load drafts library', e);
    }
    return [];
  });

  // Track settings changes in lightweight stringify state to prevent infinite loops
  const settingsString = JSON.stringify(settings);
  useEffect(() => {
    try {
      localStorage.setItem('edison_amp_active_settings', settingsString);
    } catch (e) {
      console.warn('Failed to auto-save active settings', e);
    }
  }, [settingsString]);

  const saveDraft = (name: string) => {
    const newDraft: LogoDraft = {
      id: Math.random().toString(36).substring(2, 11),
      name: name.trim() || 'Untitled Logo Design',
      updatedAt: new Date().toLocaleString(),
      settings: { ...settings }
    };
    setDrafts((prev) => {
      const updated = [newDraft, ...prev];
      try {
        localStorage.setItem('edison_amp_draft_library', JSON.stringify(updated));
      } catch (e) {
        console.error('Failed to save draft to local storage', e);
      }
      return updated;
    });
  };

  const loadDraft = (id: string) => {
    const draft = drafts.find((d) => d.id === id);
    if (draft) {
      setSettings(draft.settings);
    }
  };

  const deleteDraft = (id: string) => {
    setDrafts((prev) => {
      const updated = prev.filter((d) => d.id !== id);
      try {
        localStorage.setItem('edison_amp_draft_library', JSON.stringify(updated));
      } catch (e) {
        console.error('Failed to update drafts library', e);
      }
      return updated;
    });
  };

  const exportDraftAsJson = () => {
    const designFormula = {
      source: 'Edison Amp Text-Based Logo Designer',
      version: '1.0.0',
      timestamp: new Date().toISOString(),
      settings: settings
    };
    const payload = JSON.stringify(designFormula, null, 2);
    const fileName = `${settings.textLeft.toLowerCase() || 'edison'}_${settings.textRight.toLowerCase() || 'amp'}_design_formula.json`;
    downloadFile(payload, fileName, 'application/json');
  };

  const importDraftFromJson = (jsonString: string): boolean => {
    try {
      const parsed = JSON.parse(jsonString);
      if (parsed && typeof parsed === 'object') {
        const rawSettings = parsed.settings || parsed; // support both format forms for ultimate user friendliness
        if (rawSettings && typeof rawSettings === 'object' && ('textLeft' in rawSettings || 'primaryColor' in rawSettings)) {
          setSettings({ ...DEFAULT_LOGO_SETTINGS, ...rawSettings });
          return true;
        }
      }
    } catch (e) {
      console.error('Failed to load raw JSON config', e);
    }
    return false;
  };

  // Dynamic SVG source generation
  // We can build both the high-fidelity HTML-wrapped dynamic model, 
  // and the standard pure geometric vector paths for standard editing platforms like Illustrator.
  const compileSvgMarkup = (useForeignObject: boolean): string => {
    const activeFont = FONT_PRESETS.find((f) => f.id === settings.fontFamily) || FONT_PRESETS[0];

    // Determine typography styles
    const fontImportUrl = 'https://fonts.googleapis.com/css2?family=Comfortaa:wght@600;700&family=Fredoka:wght@600;700&family=Inter:wght@600;700&family=Montserrat:wght@600;700;800&family=Outfit:wght@600;700;800&family=Quicksand:wght@600;700&family=Space+Grotesk:wght@600;700&display=swap';
    const activeFontFamilyName = activeFont.name.split(' ')[0];

    const taglineFontFamily = 
      settings.taglineFont === 'mono' ? '"JetBrains Mono", monospace' :
      settings.taglineFont === 'space' ? '"Space Grotesk", sans-serif' :
      settings.taglineFont === 'montserrat' ? '"Montserrat", sans-serif' :
      '"Inter", sans-serif';

    // 1. FOREIGN OBJECT APPROACH (100% replica of screen rendering in all modern browsers)
    if (useForeignObject) {
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 350" width="100%" height="100%">
        <defs>
          <style>
            @import url('${fontImportUrl}');
            .vector-base-container {
              background-color: ${settings.backgroundColor};
              width: 1000px;
              height: 350px;
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;
              text-align: center;
              box-sizing: border-box;
              font-family: '${activeFontFamilyName}', system-ui, sans-serif;
            }
            .text-row-container {
              display: flex;
              align-items: center;
              justify-content: center;
              text-transform: ${settings.uppercase ? 'uppercase' : 'none'};
              font-size: 80px;
              letter-spacing: ${settings.letterSpacing}em;
              font-weight: ${settings.fontWeight};
              color: ${settings.primaryColor};
              line-height: 1;
              white-space: nowrap;
            }
            .custom-o-graphic {
              width: 1.05em;
              height: 1.05em;
              margin-left: ${settings.letterSpacing < 0.05 ? '-0.02em' : '-0.05em'};
              margin-right: -0.02em;
              display: inline-block;
            }
            .suffix-amp-row {
              margin-left: ${settings.wordGap}em;
              color: ${settings.ampColor};
            }
            .tagline-container-block {
              margin-top: ${settings.taglineGap}px;
              font-family: ${taglineFontFamily};
              font-size: ${settings.taglineFontSize}px;
              letter-spacing: ${settings.taglineSpacing}em;
              color: ${settings.taglineColor};
              text-transform: uppercase;
              font-weight: 500;
              line-height: 1.2;
              max-width: 800px;
            }
          </style>
          ${settings.dotGlow ? `
          <filter id="glow-fx" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>` : ''}
          ${settings.bulbStyle === 'glow' ? `
          <filter id="bulb-glow-fx" x="-35%" y="-35%" width="170%" height="170%">
            <feGaussianBlur stdDeviation="5" result="b1" />
            <feGaussianBlur stdDeviation="2" result="b2" />
            <feMerge>
              <feMergeNode in="b1" />
              <feMergeNode in="b2" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>` : ''}
        </defs>

        <rect width="1000" height="350" fill="${settings.backgroundColor}" />

        <foreignObject x="0" y="0" width="1000" height="350">
          <div xmlns="http://www.w3.org/1999/xhtml" class="vector-base-container">
            <div class="text-row-container">
              <span>${settings.textLeft}</span>
              <div class="custom-o-graphic">
                <svg viewBox="0 0 100 100" width="100%" height="100%">
                  <!-- O Ring -->
                  <circle cx="50" cy="50" r="40" fill="none" stroke="${settings.oColor}" stroke-width="${settings.oStrokeWidth}" />
                  
                  <!-- Internal Bulb -->
                  <g transform="translate(0, ${settings.bulbOffsetY}) scale(${settings.bulbScale})" style="transform-origin: 50px 48px">
                    <path d="M34,44 C34,35.16 41.16,28 50,28 C58.84,28 66,35.16 66,44 C66,49.8 62.8,54.5 59.5,57.8 C58,59.3 57.2,61.6 57.2,63.8 L57.2,65.5 L42.8,65.5 L42.8,63.8 C42.8,61.6 42,59.3 40.5,57.8 C37.2,54.5 34,49.8 34,44 Z" 
                          fill="${settings.bulbStyle === 'filled' ? settings.bulbStrokeColor : settings.bulbFillColor}" 
                          stroke="${settings.bulbStrokeColor}" 
                          stroke-width="${settings.bulbStrokeWidth}" 
                          ${settings.bulbStyle === 'glow' ? 'filter="url(#bulb-glow-fx)"' : ''} />
                    
                    <path d="M44.5,66.5 L55.5,66.5 C56.3,66.5 57,67 57,67.8 L57,69.5 C57,70.3 56.3,71 55.5,71 L44.5,71 C43.7,71 43,70.3 43,69.5 L43,67.8 C43,67 43.7,66.5 44.5,66.5 Z" fill="${settings.bulbStrokeColor}" />
                    <path d="M47,72.5 L53,72.5 C53.5,72.5 54,72.9 54,73.4 L53.5,75 C53,76 47,76 46.5,75 L46,73.4 C46,72.9 46.5,72.5 47,72.5 Z" fill="${settings.bulbStrokeColor}" opacity="0.9" />

                    ${settings.showDots ? `
                      <circle cx="50" cy="36" r="${settings.dotSize}" fill="${settings.dotTopColor}" ${settings.dotGlow ? 'filter="url(#glow-fx)"' : ''} />
                      <circle cx="50" cy="45" r="${settings.dotSize}" fill="${settings.dotMiddleColor}" ${settings.dotGlow ? 'filter="url(#glow-fx)"' : ''} />
                      <circle cx="50" cy="54" r="${settings.dotSize}" fill="${settings.dotBottomColor}" ${settings.dotGlow ? 'filter="url(#glow-fx)"' : ''} />
                    ` : ''}
                  </g>
                </svg>
              </div>
              <span>${settings.textRight}</span>
              ${settings.showAmp ? `<span class="suffix-amp-row">${settings.textAmp}</span>` : ''}
            </div>

            ${settings.showTagline ? `<div class="tagline-container-block">${settings.taglineText}</div>` : ''}
          </div>
        </foreignObject>
      </svg>`;
    }

    // 2. CLASSIC SV-G GEOMETRY METHOD (Figma & Illustrator friendly text layers)
    // We utilize carefully balanced alignment vectors to place items side-by-side inside standard XML groups
    const spacingRatio = 80; // sizing metric
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 350" width="100%" height="100%">
      <defs>
        <style>
          @import url('${fontImportUrl}');
          .export-font-text {
            font-family: '${activeFontFamilyName}', sans-serif;
            font-size: 80px;
            font-weight: ${settings.fontWeight};
            letter-spacing: ${settings.letterSpacing}em;
          }
          .export-font-tagline {
            font-family: ${taglineFontFamily};
            font-size: ${settings.taglineFontSize}px;
            letter-spacing: ${settings.taglineSpacing}em;
            font-weight: 500;
          }
        </style>
        ${settings.dotGlow ? `
        <filter id="anchor-glow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>` : ''}
        ${settings.bulbStyle === 'glow' ? `
        <filter id="bulb-classic-glow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="5" result="b1" />
          <feGaussianBlur stdDeviation="2" result="b2" />
          <feMerge>
            <feMergeNode in="b1" />
            <feMergeNode in="b2" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>` : ''}
      </defs>

      <!-- Backdrop -->
      <rect width="1000" height="350" fill="${settings.backgroundColor}" />

      <!-- Center-Aligned Logo Group -->
      <g transform="translate(500, 160)" text-anchor="middle">
        
        <!-- Styled Wordmark Text Elements -->
        <text class="export-font-text" fill="${settings.primaryColor}" text-anchor="middle" y="0">
          <tspan dx="0">${settings.textLeft}</tspan>
          <!-- Buffer blank spacing to sit the custom ring O underneath dynamically -->
          <tspan dx="${spacingRatio * settings.oScale * 1.35}">${settings.textRight}</tspan>
          ${settings.showAmp ? `<tspan dx="${settings.wordGap * spacingRatio * 1.1}" fill="${settings.ampColor}">${settings.textAmp}</tspan>` : ''}
        </text>

        <!-- Dynamic inline O and Bulb group, translated back into the empty space tabbed buffer -->
        <g transform="translate(${-185}, -68) scale(${settings.oScale * 0.9})" style="transform-origin: 50px 50px">
           <!-- The ring -->
           <circle cx="50" cy="50" r="40" fill="none" stroke="${settings.oColor}" stroke-width="${settings.oStrokeWidth}" />
           
           <!-- The Bulb -->
           <g transform="translate(0, ${settings.bulbOffsetY}) scale(${settings.bulbScale})" style="transform-origin: 50px 48px">
              <path d="M34,44 C34,35.16 41.16,28 50,28 C58.84,28 66,35.16 66,44 C66,49.8 62.8,54.5 59.5,57.8 C58,59.3 57.2,61.6 57.2,63.8 L57.2,65.5 L42.8,65.5 L42.8,63.8 C42.8,61.6 42,59.3 40.5,57.8 C37.2,54.5 34,49.8 34,44 Z" 
                    fill="${settings.bulbStyle === 'filled' ? settings.bulbStrokeColor : settings.bulbFillColor}" 
                    stroke="${settings.bulbStrokeColor}" 
                    stroke-width="${settings.bulbStrokeWidth}"
                    ${settings.bulbStyle === 'glow' ? 'filter="url(#bulb-classic-glow)"' : ''} />
              
              <path d="M44.5,66.5 L55.5,66.5 C56.3,66.5 57,67 57,67.8 L57,69.5 C57,70.3 56.3,71 55.5,71 L44.5,71 C43.7,71 43,70.3 43,69.5 L43,67.8 C43,67 43.7,66.5 44.5,66.5 Z" fill="${settings.bulbStrokeColor}" />
              <path d="M47,72.5 L53,72.5 C53.5,72.5 54,72.9 54,73.4 L53.5,75 C53,76 47,76 46.5,75 L46,73.4 C46,72.9 46.5,72.5 47,72.5 Z" fill="${settings.bulbStrokeColor}" opacity="0.9" />

              ${settings.showDots ? `
                <circle cx="50" cy="36" r="${settings.dotSize}" fill="${settings.dotTopColor}" ${settings.dotGlow ? 'filter="url(#anchor-glow)"' : ''} />
                <circle cx="50" cy="45" r="${settings.dotSize}" fill="${settings.dotMiddleColor}" ${settings.dotGlow ? 'filter="url(#anchor-glow)"' : ''} />
                <circle cx="50" cy="54" r="${settings.dotSize}" fill="${settings.dotBottomColor}" ${settings.dotGlow ? 'filter="url(#anchor-glow)"' : ''} />
              ` : ''}
           </g>
        </g>
      </g>

      <!-- Tagline Text Group underneath the central wordmark -->
      ${settings.showTagline ? `
      <g transform="translate(500, 245)" text-anchor="middle">
        <text class="export-font-tagline" fill="${settings.taglineColor}" text-transform="uppercase" text-anchor="middle">
          ${settings.taglineText}
        </text>
      </g>` : ''}
    </svg>`;
  };

  // Triggers instant file download on client anchor
  const downloadFile = (content: string, fileName: string, mimeType: string) => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Triggers SVG Vector download
  const handleExportSvg = (useForeignObject: boolean) => {
    const markup = compileSvgMarkup(useForeignObject);
    const suffixStr = useForeignObject ? 'universal' : 'vector_path';
    const cleanFileName = `${settings.textLeft.toLowerCase()}_${settings.textRight.toLowerCase()}_logo_${suffixStr}.svg`;
    downloadFile(markup, cleanFileName, 'image/svg+xml;charset=utf-8');
  };

  // Triggers High Res PNG compiling by drawing vector on raster canvas
  const handleExportPng = () => {
    // Generate clean markup
    const xmlMarkup = compileSvgMarkup(false);
    const svgBlob = new Blob([xmlMarkup], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      // Create high-girth 2400px canvas for pristine raw print resolutions
      const canvas = document.createElement('canvas');
      canvas.width = 2400;
      canvas.height = 840; // Maintain 20:7 ratio
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = settings.backgroundColor;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Draw image onto canvas size
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        try {
          const pngUrl = canvas.toDataURL('image/png');
          const cleanFileName = `${settings.textLeft.toLowerCase()}_${settings.textRight.toLowerCase()}_logo_hd.png`;
          
          const a = document.createElement('a');
          a.href = pngUrl;
          a.download = cleanFileName;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
        } catch (err) {
          console.error("Canvas export failed:", err);
          // Fallback if canvas is tainted (should not be as svg block is client generated)
          alert("Could not complete raster export due to security constraints. Please stick with vectorized SVG.");
        }
      }
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  // Copies the compiled XML markup into clipboard for immediate utility
  const handleCopyToClipboard = () => {
    const markup = compileSvgMarkup(false);
    navigator.clipboard.writeText(markup).catch((e) => {
      console.error('Could not copy markup automatically:', e);
    });
  };

  // Resets settings back to the basic template
  const handleReset = () => {
    setSettings(DEFAULT_LOGO_SETTINGS);
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col font-sans select-none selection:bg-indigo-500/30 selection:text-white">
      {/* Visual Application Topbar */}
      <Header />

      {/* Main Responsive Design board structure */}
      <div className="flex-1 grid grid-cols-1 xl:grid-cols-12 overflow-hidden h-full">
        
        {/* LEFT WORKSPACE GRID PANE (7 Col) */}
        <main className="xl:col-span-7 p-6 overflow-y-auto space-y-6 flex flex-col scrollbar-thin">
          
          {/* 1. Main Canvas container */}
          <div className="flex flex-col space-y-3 rounded-2xl bg-slate-900 border border-slate-800 p-4.5 shadow-lg relative group transition-all">
            
            {/* Canvas Options Header */}
            <div className="flex items-center justify-between text-slate-100 z-10 select-none border-b border-slate-850 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-ping" />
                <span className="text-xs font-bold tracking-wide uppercase text-slate-300">
                  Logo Canvas Workspace
                </span>
              </div>

              {/* Utility shortcuts */}
              <div className="flex items-center gap-3">
                {/* Wind fan simulator (spinning effect visualization) */}
                <button
                  type="button"
                  onClick={() => setIsFanSpinning(!isFanSpinning)}
                  className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase transition-all duration-200 flex items-center gap-1.5 border cursor-pointer
                    ${isFanSpinning 
                      ? 'bg-indigo-600 border-indigo-500 text-white shadow' 
                      : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white hover:border-slate-700'}`}
                  title={`${isFanSpinning ? 'Stop' : 'Start'} fan rotation simulation`}
                >
                  <Wind className={`w-3.5 h-3.5 ${isFanSpinning ? 'animate-spin' : ''}`} style={{ animationDuration: '0.8s' }} />
                  HVLS Simulation
                </button>

                <button
                  onClick={() => setIsFullscreen(!isFullscreen)}
                  className="p-1.5 rounded bg-slate-950 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800 transition-all cursor-pointer"
                  title="Toggle Fullscreen preview focus"
                >
                  {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            {/* The Actual Display Stage Frame */}
            <div className={`rounded-xl overflow-hidden relative border border-slate-850 transition-all duration-300 flex items-center justify-center shadow-inner
              ${isFullscreen ? 'min-h-[480px]' : 'min-h-[300px]'}`}
            >
              <LogoRenderer 
                settings={settings} 
                isInteractive={true} 
                className={isFanSpinning ? 'transition-all' : ''}
              />

              {/* Glowing active ambient aura behind the logo for a beautiful high-end lighting brand finish */}
              <div 
                className="absolute inset-0 pointer-events-none transition-all duration-300 opacity-20 filter blur-3xl z-0 scale-95"
                style={{
                  background: `radial-gradient(circle, ${settings.dotTopColor} 0%, transparent 60%)`
                }}
              />
            </div>

            {/* Brief Instructions Helper */}
            <div className="flex flex-col sm:flex-row justify-between sm:items-center text-[11px] text-slate-400 gap-2 border-t border-slate-850 pt-2.5 select-none font-medium">
              <span className="flex items-center gap-1.5">
                <Grid className="w-3.5 h-3.5 text-slate-500" />
                Change colors, sizing, and style properties inside the tabbed panel to the right.
              </span>
              <span className="text-slate-500 font-mono text-[9px] uppercase tracking-wide">
                24-Bit Color Vector Compiled
              </span>
            </div>
          </div>

          {/* 2. Mockups Showcase Area */}
          <MockupShowcase settings={settings} />

        </main>

        {/* RIGHT CONTROL PANEL PANE (5 Col) */}
        <aside className="xl:col-span-5 h-full overflow-hidden">
          <ControlPanel
            settings={settings}
            setSettings={setSettings}
            resetToDefault={handleReset}
            exportAsSvg={handleExportSvg}
            exportAsPng={handleExportPng}
            copySvgToClipboard={handleCopyToClipboard}
            drafts={drafts}
            saveDraft={saveDraft}
            loadDraft={loadDraft}
            deleteDraft={deleteDraft}
            importDraftFromJson={importDraftFromJson}
            exportDraftAsJson={exportDraftAsJson}
          />
        </aside>

      </div>
    </div>
  );
}
