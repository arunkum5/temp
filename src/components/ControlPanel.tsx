import React, { useState, useRef } from 'react';
import { LogoSettings, ThemePreset, LogoDraft } from '../types';
import { THEME_PRESETS, FONT_PRESETS } from '../constants';
import { 
  Paintbrush, 
  Type, 
  Lightbulb, 
  Sliders, 
  Download, 
  Code, 
  RotateCcw, 
  Check, 
  Grid, 
  Sparkles, 
  FileText,
  Bookmark,
  Eye,
  Settings,
  Save,
  FolderOpen,
  FileUp,
  FileDown,
  Trash2,
  Plus,
  Calendar
} from 'lucide-react';

interface ControlPanelProps {
  settings: LogoSettings;
  setSettings: React.Dispatch<React.SetStateAction<LogoSettings>>;
  resetToDefault: () => void;
  exportAsSvg: (useForeignObject: boolean) => void;
  exportAsPng: () => void;
  copySvgToClipboard: () => void;
  
  // Saved drafts states & operations
  drafts: LogoDraft[];
  saveDraft: (name: string) => void;
  loadDraft: (id: string) => void;
  deleteDraft: (id: string) => void;
  importDraftFromJson: (jsonString: string) => boolean;
  exportDraftAsJson: () => void;
}

type TabType = 'presets' | 'text' | 'emblem' | 'tagline' | 'drafts' | 'export';

export default function ControlPanel({
  settings,
  setSettings,
  resetToDefault,
  exportAsSvg,
  exportAsPng,
  copySvgToClipboard,
  drafts,
  saveDraft,
  loadDraft,
  deleteDraft,
  importDraftFromJson,
  exportDraftAsJson
}: ControlPanelProps) {
  const [activeTab, setActiveTab] = useState<TabType>('presets');
  const [copiedStatus, setCopiedStatus] = useState(false);
  const [newDraftName, setNewDraftName] = useState('');
  const [importFeedback, setImportFeedback] = useState<{ success: boolean; message: string } | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      handleFile(files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFile(files[0]);
    }
  };

  const handleFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      try {
        const success = importDraftFromJson(content);
        if (success) {
          setImportFeedback({ success: true, message: 'Design loaded successfully!' });
        } else {
          setImportFeedback({ success: false, message: 'Invalid configuration file format.' });
        }
      } catch (err) {
        setImportFeedback({ success: false, message: 'Failed to parse JSON file.' });
      }
      setTimeout(() => setImportFeedback(null), 3000);
    };
    reader.readAsText(file);
  };


  // Quick theme applicator
  const applyTheme = (preset: ThemePreset) => {
    setSettings((prev) => ({
      ...prev,
      themePresetName: preset.name,
      backgroundColor: preset.backgroundColor,
      primaryColor: preset.primaryColor,
      ampColor: preset.ampColor,
      oColor: preset.oColor,
      bulbStrokeColor: preset.bulbStrokeColor,
      bulbFillColor: preset.bulbFillColor,
      dotTopColor: preset.dotTopColor,
      dotMiddleColor: preset.dotMiddleColor,
      dotBottomColor: preset.dotBottomColor,
      taglineColor: preset.taglineColor,
      taglineBarColor: preset.taglineBarColor,
    }));
  };

  // Safe handler for inline number updates
  const updateSetting = <K extends keyof LogoSettings>(key: K, value: LogoSettings[K]) => {
    setSettings((prev) => ({
      ...prev,
      [key]: value
    }));
  };

  const tabs: { id: TabType; label: string; icon: React.ReactNode }[] = [
    { id: 'presets', label: 'Preset Themes', icon: <Paintbrush className="w-4 h-4" /> },
    { id: 'text', label: 'Typography', icon: <Type className="w-4 h-4" /> },
    { id: 'emblem', label: 'O Bulb Emblem', icon: <Lightbulb className="w-4 h-4" /> },
    { id: 'tagline', label: 'Tagline & Gap', icon: <Sliders className="w-4 h-4" /> },
    { id: 'drafts', label: 'Save / Load', icon: <FolderOpen className="w-4 h-4" /> },
    { id: 'export', label: 'Export Logo', icon: <Download className="w-4 h-4" /> },
  ];

  const handleCopyCode = () => {
    copySvgToClipboard();
    setCopiedStatus(true);
    setTimeout(() => setCopiedStatus(false), 2000);
  };

  return (
    <div className="bg-slate-900 border-l border-slate-800 text-slate-100 flex flex-col h-full overflow-hidden">
      {/* Header Controls */}
      <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/80">
        <div className="flex items-center gap-2">
          <Settings className="w-5 h-5 text-indigo-400" />
          <h2 id="control-panel-heading" className="font-semibold text-sm uppercase tracking-wider text-slate-200">
            Design Controls
          </h2>
        </div>
        <button
          onClick={resetToDefault}
          className="p-1 px-2.5 rounded-md text-xs font-medium text-slate-400 hover:text-white hover:bg-slate-800 transition-all duration-200 flex items-center gap-1.5 border border-slate-800"
          title="Reset back to standard Edison design"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Brand
        </button>
      </div>

      {/* Tabs Navigation Row */}
      <div className="flex border-b border-slate-800 bg-slate-950/30 overflow-x-auto whitespace-nowrap scrollbar-none">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 flex items-center justify-center gap-2 px-4 py-3.5 text-xs font-semibold tracking-wide border-b-2 transition-all duration-200
              ${activeTab === tab.id
                ? 'border-indigo-500 text-indigo-400 bg-slate-800/40'
                : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/10'
              }`}
          >
            {tab.icon}
            <span className="hidden sm:inline">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Active Tab Panel Body */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        
        {/* PRESETS TAB */}
        {activeTab === 'presets' && (
          <div className="space-y-5 animate-fade-in">
            <div className="space-y-1">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                Curated Brand Moods
              </h3>
              <p className="text-xs text-slate-400 leading-normal">
                Quickly load cohesive color palettes customized for display layouts, website headers, and branding collateral.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3.5 pt-2">
              {THEME_PRESETS.map((preset) => {
                const isSelected = settings.themePresetName === preset.name;
                return (
                  <button
                    key={preset.name}
                    onClick={() => applyTheme(preset)}
                    className={`text-left p-4 rounded-xl border transition-all duration-200 group flex flex-col justify-between
                      ${isSelected 
                        ? 'bg-gradient-to-br from-slate-800 to-indigo-950/40 border-indigo-500 ring-2 ring-indigo-500/20' 
                        : 'bg-slate-950/50 border-slate-800 hover:border-slate-700 hover:bg-slate-950/85'}`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold text-sm text-slate-200">{preset.label}</span>
                        {isSelected && (
                          <span className="bg-indigo-500 text-[10px] uppercase font-bold text-white px-2 py-0.5 rounded-full flex items-center gap-1">
                            <Check className="w-2.5 h-2.5" />
                            Active
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-400 mb-3 leading-normal">{preset.description}</p>
                    </div>

                    {/* Color swatches rendering on bottom of preset card */}
                    <div className="flex items-center gap-2 pt-1 border-t border-slate-800/40 w-full mt-1 justify-between">
                      <div className="flex gap-1.5 items-center">
                        <span className="text-[10px] text-slate-500 font-mono">Palette:</span>
                        <div className="flex -space-x-1.5">
                          <span className="w-4 h-4 rounded-full border border-slate-700" style={{ backgroundColor: preset.backgroundColor }} title="Back" />
                          <span className="w-4 h-4 rounded-full border border-slate-700" style={{ backgroundColor: preset.primaryColor }} title="PrimaryText" />
                          <span className="w-4 h-4 rounded-full border border-slate-700" style={{ backgroundColor: preset.ampColor }} title="AmpText" />
                          <span className="w-4 h-4 rounded-full border border-slate-700" style={{ backgroundColor: preset.dotTopColor }} title="TopDot" />
                          <span className="w-4 h-4 rounded-full border border-slate-700" style={{ backgroundColor: preset.dotMiddleColor }} title="MidDot" />
                          <span className="w-4 h-4 rounded-full border border-slate-700" style={{ backgroundColor: preset.dotBottomColor }} title="BotDot" />
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Custom Background Color quick picker */}
            <div className="p-4 bg-slate-950/40 border border-slate-800/80 rounded-xl space-y-3 mt-6">
              <label htmlFor="custom-bg-picker" className="text-xs font-semibold text-slate-300 block">
                Custom Target Background Color
              </label>
              <div className="flex items-center gap-3">
                <input
                  id="custom-bg-picker"
                  type="color"
                  value={settings.backgroundColor}
                  onChange={(e) => updateSetting('backgroundColor', e.target.value)}
                  className="w-10 h-10 border border-slate-700 rounded-lg cursor-pointer bg-transparent"
                />
                <div className="flex-1">
                  <input
                    type="text"
                    value={settings.backgroundColor}
                    onChange={(e) => updateSetting('backgroundColor', e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-300 uppercase font-mono"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TYPOGRAPHY & BRAND TEXT TAB */}
        {activeTab === 'text' && (
          <div className="space-y-6 animate-fade-in">
            {/* 1. Brand text inputs */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                <Bookmark className="w-3.5 h-3.5 text-indigo-400" />
                Wordmark Characters
              </h3>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="left-text-input" className="text-[11px] font-medium text-slate-400 block mb-1">Prefix text</label>
                  <input
                    id="left-text-input"
                    type="text"
                    value={settings.textLeft}
                    onChange={(e) => updateSetting('textLeft', e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-lg px-3 py-2 text-sm text-white tracking-widest"
                  />
                </div>
                <div>
                  <label htmlFor="right-text-input" className="text-[11px] font-medium text-slate-400 block mb-1">O-Suffix text</label>
                  <input
                    id="right-text-input"
                    type="text"
                    value={settings.textRight}
                    onChange={(e) => updateSetting('textRight', e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-lg px-3 py-2 text-sm text-white tracking-widest"
                  />
                </div>
              </div>

              <div className="p-3 bg-slate-950/20 rounded-lg border border-slate-800 text-[11px] text-slate-400 leading-relaxed">
                ⚡ The letter <strong className="text-white font-mono">&quot;O&quot;</strong> is automatically extracted and replaced with the custom vector ring and centered light bulb emblem.
              </div>

              {/* Suffix "AMP" setup */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between">
                  <label htmlFor="amp-text-input" className="text-[11px] font-medium text-slate-400">Co-Brand Suffix (e.g. AMP)</label>
                  <input
                    type="checkbox"
                    checked={settings.showAmp}
                    onChange={(e) => updateSetting('showAmp', e.target.checked)}
                    className="w-4 h-4 accent-indigo-500 rounded cursor-pointer"
                  />
                </div>
                {settings.showAmp && (
                  <input
                    id="amp-text-input"
                    type="text"
                    value={settings.textAmp}
                    onChange={(e) => updateSetting('textAmp', e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-lg px-3 py-2 text-sm text-yellow-300"
                  />
                )}
              </div>

              {/* Transfrom Case Toggle */}
              <div className="flex items-center justify-between pt-1">
                <span className="text-[11px] font-medium text-slate-400">Force Uppercase Mode</span>
                <button
                  type="button"
                  onClick={() => updateSetting('uppercase', !settings.uppercase)}
                  className={`w-10 h-5.5 rounded-full p-0.5 transition-colors duration-200 outline-none
                    ${settings.uppercase ? 'bg-indigo-500' : 'bg-slate-700'}`}
                >
                  <div className={`w-4.5 h-4.5 bg-white rounded-full shadow-md transform transition-transform duration-200
                    ${settings.uppercase ? 'translate-x-4.5' : 'translate-x-0'}`} 
                  />
                </button>
              </div>
            </div>

            {/* 2. Choose Font Presets */}
            <div className="space-y-3 pt-3 border-t border-slate-800">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest block">
                Primary Brand Font
              </h3>
              <p className="text-[11px] text-slate-400 leading-normal mb-2">
                The font shapes the thickness and roundness of the letter glyphs.
              </p>
              <div className="grid grid-cols-2 gap-2">
                {FONT_PRESETS.map((font) => (
                  <button
                    key={font.id}
                    onClick={() => updateSetting('fontFamily', font.id)}
                    className={`py-2 px-3 rounded-lg border text-left text-xs transition-all duration-150
                      ${settings.fontFamily === font.id
                        ? 'border-indigo-500 text-indigo-400 bg-indigo-500/10'
                        : 'border-slate-800 hover:border-slate-700 text-slate-300 hover:bg-slate-850'}`}
                  >
                    <span className="font-semibold block">{font.name}</span>
                    <span className="text-[9px] text-slate-500 uppercase font-mono">EDISON AMP</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Spacing controls */}
            <div className="space-y-4 pt-3 border-t border-slate-800">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest block">
                Sizing & Spacing Sliders
              </h3>

              {/* Font Weight */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-medium text-slate-400">
                  <label htmlFor="font-weight-select">Typographic Stroke Girth</label>
                  <span className="text-slate-300 font-mono text-[10px]">{settings.fontWeight} (Weght)</span>
                </div>
                <select
                  id="font-weight-select"
                  value={settings.fontWeight}
                  onChange={(e) => updateSetting('fontWeight', e.target.value as any)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-lg p-2 text-xs text-white"
                >
                  <option value="300">Light (300)</option>
                  <option value="400">Regular (400)</option>
                  <option value="500">Medium (500)</option>
                  <option value="600 font-semibold">Semibold (600)</option>
                  <option value="700 font-bold">Bold (700)</option>
                  <option value="800 font-extrabold">Extra Bold (800)</option>
                </select>
              </div>

              {/* Logo Size */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-medium text-slate-400">
                  <label htmlFor="logo-size-slider">Logo Canvas Scale</label>
                  <span className="text-slate-300 font-mono text-[10px]">{Math.round(settings.fontSize)}%</span>
                </div>
                <input
                  id="logo-size-slider"
                  type="range"
                  min="40"
                  max="160"
                  value={settings.fontSize}
                  onChange={(e) => updateSetting('fontSize', parseInt(e.target.value))}
                  className="w-full h-1 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                />
              </div>

              {/* Letter Spacing */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-medium text-slate-400">
                  <label htmlFor="letter-spacing-slider">Kerning (Letter Spacing)</label>
                  <span className="text-indigo-400 font-mono text-[10px]">{settings.letterSpacing.toFixed(2)}em</span>
                </div>
                <input
                  id="letter-spacing-slider"
                  type="range"
                  min="-0.04"
                  max="0.25"
                  step="0.01"
                  value={settings.letterSpacing}
                  onChange={(e) => updateSetting('letterSpacing', parseFloat(e.target.value))}
                  className="w-full h-1 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                />
              </div>

              {/* Gap between EDISON and AMP */}
              {settings.showAmp && (
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-medium text-slate-400">
                    <label htmlFor="word-gap-slider">Gap Word Segment Separation</label>
                    <span className="text-indigo-400 font-mono text-[10px]">{settings.wordGap.toFixed(2)}em</span>
                  </div>
                  <input
                    id="word-gap-slider"
                    type="range"
                    min="0.10"
                    max="1.50"
                    step="0.05"
                    value={settings.wordGap}
                    onChange={(e) => updateSetting('wordGap', parseFloat(e.target.value))}
                    className="w-full h-1 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                  />
                </div>
              )}

              {/* Text Primary and Accent Color selectors */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="space-y-1.5">
                  <label htmlFor="primary-color-picker" className="text-[10px] text-slate-400 uppercase tracking-wider block">Primary Text</label>
                  <div className="flex items-center gap-2">
                    <input
                      id="primary-color-picker"
                      type="color"
                      value={settings.primaryColor}
                      onChange={(e) => updateSetting('primaryColor', e.target.value)}
                      className="w-7 h-7 rounded border border-slate-700 bg-transparent cursor-pointer"
                    />
                    <input
                      type="text"
                      aria-label="Primary Text Color HEX"
                      value={settings.primaryColor}
                      onChange={(e) => updateSetting('primaryColor', e.target.value)}
                      className="w-full bg-slate-950 text-slate-300 font-mono text-[10px] px-1.5 py-1 rounded border border-slate-800"
                    />
                  </div>
                </div>

                {settings.showAmp && (
                  <div className="space-y-1.5">
                    <label htmlFor="amp-color-picker" className="text-[10px] text-slate-400 uppercase tracking-wider block">Suffix Text (&apos;AMP&apos;)</label>
                    <div className="flex items-center gap-2">
                      <input
                        id="amp-color-picker"
                        type="color"
                        value={settings.ampColor}
                        onChange={(e) => updateSetting('ampColor', e.target.value)}
                        className="w-7 h-7 rounded border border-slate-700 bg-transparent cursor-pointer"
                      />
                      <input
                        type="text"
                        aria-label="Suffix Text Color HEX"
                        value={settings.ampColor}
                        onChange={(e) => updateSetting('ampColor', e.target.value)}
                        className="w-full bg-slate-950 text-slate-300 font-mono text-[10px] px-1.5 py-1 rounded border border-slate-800"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* EMBLEM EMBEDDED LIGHTBULB TAB */}
        {activeTab === 'emblem' && (
          <div className="space-y-6 animate-fade-in">
            
            {/* O Ring parameters */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest block">
                Emblem Ring (The Letter O)
              </h3>

              {/* O Color */}
              <div className="space-y-1.5">
                <label htmlFor="o-color-picker" className="text-xs font-medium text-slate-400 block">Outer Ring Color</label>
                <div className="flex items-center gap-3">
                  <input
                    id="o-color-picker"
                    type="color"
                    value={settings.oColor}
                    onChange={(e) => updateSetting('oColor', e.target.value)}
                    className="w-8 h-8 rounded border border-slate-700 bg-transparent cursor-pointer"
                  />
                  <input
                    type="text"
                    aria-label="Outer Ring Color HEX"
                    value={settings.oColor}
                    onChange={(e) => updateSetting('oColor', e.target.value)}
                    className="flex-1 bg-slate-950 text-slate-200 rounded px-2.5 py-1 text-xs border border-slate-800 uppercase font-mono"
                  />
                </div>
              </div>

              {/* O Stroke Width */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-medium text-slate-400">
                  <label htmlFor="o-stroke-slider">Ring Stroke Thickness</label>
                  <span className="text-indigo-400 font-mono text-[10px]">{settings.oStrokeWidth}px</span>
                </div>
                <input
                  id="o-stroke-slider"
                  type="range"
                  min="4"
                  max="24"
                  value={settings.oStrokeWidth}
                  onChange={(e) => updateSetting('oStrokeWidth', parseInt(e.target.value))}
                  className="w-full h-1 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                />
              </div>

              {/* O Ring Scale */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-medium text-slate-400">
                  <label htmlFor="o-scale-slider">Ring Radial Sizing</label>
                  <span className="text-indigo-400 font-mono text-[10px]">{settings.oScale.toFixed(2)}x</span>
                </div>
                <input
                  id="o-scale-slider"
                  type="range"
                  min="0.70"
                  max="1.30"
                  step="0.02"
                  value={settings.oScale}
                  onChange={(e) => updateSetting('oScale', parseFloat(e.target.value))}
                  className="w-full h-1 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                />
              </div>
            </div>

            {/* Embedded Bulb glass outline style */}
            <div className="space-y-4 pt-3 border-t border-slate-800">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest block">
                Internal Light Bulb Shape
              </h3>

              {/* Bulb Style Preset */}
              <div className="space-y-1.5">
                <label id="bulb-theme-label" className="text-xs text-slate-400 block">Bulb Finish / Shade</label>
                <div className="grid grid-cols-2 gap-2" role="group" aria-labelledby="bulb-theme-label">
                  {(['outline', 'filled', 'minimal', 'glow'] as const).map((style) => (
                    <button
                      key={style}
                      type="button"
                      onClick={() => updateSetting('bulbStyle', style)}
                      className={`py-1.5 px-2 text-xs font-medium capitalize rounded-lg border text-center transition-all duration-150
                        ${settings.bulbStyle === style
                          ? 'border-indigo-500 text-indigo-400 bg-indigo-500/10'
                          : 'border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-850'
                        }`}
                    >
                      {style === 'glow' ? '🔥 Neon Glow' : style}
                    </button>
                  ))}
                </div>
              </div>

              {/* Bulb Scale */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-medium text-slate-400">
                  <label htmlFor="bulb-scale-slider">Bulb Vector Scaling</label>
                  <span className="text-indigo-400 font-mono text-[10px]">{Math.round(settings.bulbScale * 100)}%</span>
                </div>
                <input
                  id="bulb-scale-slider"
                  type="range"
                  min="0.60"
                  max="1.40"
                  step="0.05"
                  value={settings.bulbScale}
                  onChange={(e) => updateSetting('bulbScale', parseFloat(e.target.value))}
                  className="w-full h-1 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                />
              </div>

              {/* Bulb Offset Y */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-medium text-slate-400">
                  <label htmlFor="bulb-offset-slider">Vertical Alignment Offset</label>
                  <span className="text-indigo-400 font-mono text-[10px]">{settings.bulbOffsetY}px</span>
                </div>
                <input
                  id="bulb-offset-slider"
                  type="range"
                  min="-15"
                  max="15"
                  step="1"
                  value={settings.bulbOffsetY}
                  onChange={(e) => updateSetting('bulbOffsetY', parseInt(e.target.value))}
                  className="w-full h-1 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                />
              </div>

              {/* Colors for bulb outline and fill */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="space-y-1.5">
                  <label htmlFor="bulb-stroke-color-picker" className="text-[10px] text-slate-400 uppercase tracking-wider block">Bulb Glass Stroke</label>
                  <div className="flex items-center gap-1.5">
                    <input
                      id="bulb-stroke-color-picker"
                      type="color"
                      value={settings.bulbStrokeColor}
                      onChange={(e) => updateSetting('bulbStrokeColor', e.target.value)}
                      className="w-6 h-6 rounded bg-transparent cursor-pointer border border-slate-700"
                    />
                    <input
                      type="text"
                      aria-label="Bulb Glass Stroke Color HEX"
                      value={settings.bulbStrokeColor}
                      onChange={(e) => updateSetting('bulbStrokeColor', e.target.value)}
                      className="w-full bg-slate-950 text-slate-300 font-mono text-[9px] px-1 py-0.5 rounded border border-slate-850"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="bulb-fill-color-picker" className="text-[10px] text-slate-400 uppercase tracking-wider block">Bulb Glass Fill</label>
                  <div className="flex items-center gap-1.5">
                    <input
                      id="bulb-fill-color-picker"
                      type="color"
                      value={settings.bulbFillColor === 'transparent' ? '#000000' : settings.bulbFillColor}
                      onChange={(e) => updateSetting('bulbFillColor', e.target.value)}
                      disabled={settings.bulbStyle === 'filled'}
                      className="w-6 h-6 rounded bg-transparent cursor-pointer border border-slate-700 disabled:opacity-25"
                    />
                    <input
                      type="text"
                      aria-label="Bulb Glass Fill Color HEX"
                      value={settings.bulbFillColor}
                      onChange={(e) => updateSetting('bulbFillColor', e.target.value)}
                      disabled={settings.bulbStyle === 'filled'}
                      className="w-full bg-slate-950 text-slate-300 font-mono text-[9px] px-1 py-0.5 rounded border border-slate-850 disabled:opacity-25"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Filament Dots Controls - Orange/Green/Blue */}
            <div className="space-y-4 pt-3 border-t border-slate-800">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                  3-Dot Glowing Filament
                </h3>
                <input
                  type="checkbox"
                  checked={settings.showDots}
                  aria-label="Show Filament Dots"
                  onChange={(e) => updateSetting('showDots', e.target.checked)}
                  className="w-4 h-4 accent-indigo-500 rounded cursor-pointer"
                />
              </div>

              {settings.showDots && (
                <>
                  {/* Glowing filter checkbox */}
                  <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-950/40 border border-slate-800">
                    <span className="text-xs text-slate-300 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-yellow-400 animate-pulse" />
                      Emit Active Luminous Glow
                    </span>
                    <input
                      type="checkbox"
                      checked={settings.dotGlow}
                      aria-label="Toggle Glow Filter"
                      onChange={(e) => updateSetting('dotGlow', e.target.checked)}
                      className="w-4 h-4 accent-indigo-500 rounded cursor-pointer"
                    />
                  </div>

                  {/* Dot Dimensions */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-medium text-slate-400">
                      <label htmlFor="dot-radius-slider">Filament Dot Radius</label>
                      <span className="text-indigo-400 font-mono text-[10px]">{settings.dotSize.toFixed(1)}px</span>
                    </div>
                    <input
                      id="dot-radius-slider"
                      type="range"
                      min="1.5"
                      max="7.0"
                      step="0.5"
                      value={settings.dotSize}
                      onChange={(e) => updateSetting('dotSize', parseFloat(e.target.value))}
                      className="w-full h-1 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                    />
                  </div>

                  {/* Dot Color Customizers */}
                  <div className="space-y-2.5 bg-slate-950/20 p-3 rounded-lg border border-slate-850">
                    <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">Custom Filament Color Scheme</span>
                    
                    {/* Top Dot picker */}
                    <div className="flex items-center justify-between gap-4">
                      <label htmlFor="top-dot-color-picker" className="text-xs text-slate-300 flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: settings.dotTopColor }} />
                        Primary Glowing Dot
                      </label>
                      <input
                        id="top-dot-color-picker"
                        type="color"
                        value={settings.dotTopColor}
                        onChange={(e) => updateSetting('dotTopColor', e.target.value)}
                        className="w-6 h-6 rounded cursor-pointer bg-transparent"
                      />
                    </div>

                    {/* Middle Dot picker */}
                    <div className="flex items-center justify-between gap-4">
                      <label htmlFor="middle-dot-color-picker" className="text-xs text-slate-300 flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: settings.dotMiddleColor }} />
                        Intermediate Tech Dot
                      </label>
                      <input
                        id="middle-dot-color-picker"
                        type="color"
                        value={settings.dotMiddleColor}
                        onChange={(e) => updateSetting('dotMiddleColor', e.target.value)}
                        className="w-6 h-6 rounded cursor-pointer bg-transparent"
                      />
                    </div>

                    {/* Bottom Dot picker */}
                    <div className="flex items-center justify-between gap-4">
                      <label htmlFor="bottom-dot-color-picker" className="text-xs text-slate-300 flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: settings.dotBottomColor }} />
                        Base Polar Dot
                      </label>
                      <input
                        id="bottom-dot-color-picker"
                        type="color"
                        value={settings.dotBottomColor}
                        onChange={(e) => updateSetting('dotBottomColor', e.target.value)}
                        className="w-6 h-6 rounded cursor-pointer bg-transparent"
                      />
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* TAGLINE CUSTOMIZER TAB */}
        {activeTab === 'tagline' && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                Tagline Configuration
              </h3>
              <input
                type="checkbox"
                checked={settings.showTagline}
                aria-label="Enable Tagline"
                onChange={(e) => updateSetting('showTagline', e.target.checked)}
                className="w-4 h-4 accent-indigo-500 rounded cursor-pointer"
              />
            </div>

            {settings.showTagline && (
              <div className="space-y-5">
                {/* Tagline Text Input */}
                <div className="space-y-1.5">
                  <label htmlFor="tagline-text-input" className="text-xs text-slate-400 block">Tagline Content Text</label>
                  <textarea
                    id="tagline-text-input"
                    value={settings.taglineText}
                    onChange={(e) => updateSetting('taglineText', e.target.value)}
                    rows={2}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-lg px-3 py-2 text-xs text-white leading-relaxed font-sans"
                  />
                </div>

                {/* Tagline Typography Choice */}
                <div className="space-y-1.5">
                  <label htmlFor="tagline-font-select" className="text-xs text-slate-400 block">Tagline Font Pair</label>
                  <select
                    id="tagline-font-select"
                    value={settings.taglineFont}
                    onChange={(e) => updateSetting('taglineFont', e.target.value as any)}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-lg p-2 text-xs text-white"
                  >
                    <option value="sans">Inter Sans (Clean Modern)</option>
                    <option value="mono">JetBrains Mono (Technical Industrial)</option>
                    <option value="space">Space Grotesk (Electrical Tech)</option>
                    <option value="montserrat">Montserrat (Heavy Impact)</option>
                  </select>
                </div>

                {/* Tagline Color */}
                <div className="space-y-1.5">
                  <label htmlFor="tagline-color-picker" className="text-xs text-slate-400 block font-medium">Tagline Color</label>
                  <div className="flex items-center gap-3">
                    <input
                      id="tagline-color-picker"
                      type="color"
                      value={settings.taglineColor}
                      onChange={(e) => updateSetting('taglineColor', e.target.value)}
                      className="w-8 h-8 rounded border border-slate-700 bg-transparent cursor-pointer"
                    />
                    <input
                      type="text"
                      aria-label="Tagline Color HEX"
                      value={settings.taglineColor}
                      onChange={(e) => updateSetting('taglineColor', e.target.value)}
                      className="flex-1 bg-slate-950 text-slate-200 rounded px-2.5 py-1 text-xs border border-slate-800 uppercase font-mono"
                    />
                  </div>
                </div>

                {/* Sizing and spacings */}
                <div className="space-y-4 pt-2 border-t border-slate-800">
                  {/* Tagline Font Size */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-medium text-slate-400">
                      <label htmlFor="tagline-size-slider">Tagline Font Size</label>
                      <span className="text-indigo-400 font-mono text-[10px]">{settings.taglineFontSize}px</span>
                    </div>
                    <input
                      id="tagline-size-slider"
                      type="range"
                      min="8"
                      max="24"
                      value={settings.taglineFontSize}
                      onChange={(e) => updateSetting('taglineFontSize', parseInt(e.target.value))}
                      className="w-full h-1 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                    />
                  </div>

                  {/* Letter tracking */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-medium text-slate-400">
                      <label htmlFor="tagline-spacing-slider">Tagline Character Tracking</label>
                      <span className="text-indigo-400 font-mono text-[10px]">{settings.taglineSpacing.toFixed(2)}em</span>
                    </div>
                    <input
                      id="tagline-spacing-slider"
                      type="range"
                      min="0.05"
                      max="0.45"
                      step="0.01"
                      value={settings.taglineSpacing}
                      onChange={(e) => updateSetting('taglineSpacing', parseFloat(e.target.value))}
                      className="w-full h-1 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                    />
                  </div>

                  {/* Tagline Gap margin top */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-medium text-slate-400">
                      <label htmlFor="tagline-gap-slider">Vertical Separation (Gap Top)</label>
                      <span className="text-indigo-400 font-mono text-[10px]">{settings.taglineGap}px</span>
                    </div>
                    <input
                      id="tagline-gap-slider"
                      type="range"
                      min="4"
                      max="45"
                      value={settings.taglineGap}
                      onChange={(e) => updateSetting('taglineGap', parseInt(e.target.value))}
                      className="w-full h-1 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                    />
                  </div>
                </div>

                {/* Decorative horizontal side accent lines */}
                <div className="space-y-3 pt-3 border-t border-slate-800">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-300">Horizontal Rule Accents</span>
                    <input
                      type="checkbox"
                      checked={settings.showTaglineBars}
                      aria-label="Show Tagline Side Bars"
                      onChange={(e) => updateSetting('showTaglineBars', e.target.checked)}
                      className="w-4 h-4 accent-indigo-500 rounded cursor-pointer"
                    />
                  </div>

                  {settings.showTaglineBars && (
                    <div className="space-y-1.5">
                      <label htmlFor="tagline-bar-color" className="text-[10px] text-slate-400 uppercase tracking-widest block">Accent Bar Color</label>
                      <div className="flex items-center gap-2">
                        <input
                          id="tagline-bar-color"
                          type="color"
                          value={settings.taglineBarColor}
                          onChange={(e) => updateSetting('taglineBarColor', e.target.value)}
                          className="w-6 h-6 rounded cursor-pointer bg-transparent"
                        />
                        <input
                          type="text"
                          aria-label="Tagline Bar Accent Color HEX"
                          value={settings.taglineBarColor}
                          onChange={(e) => updateSetting('taglineBarColor', e.target.value)}
                          className="w-24 bg-slate-950 text-slate-300 font-mono text-[10px] p-1 rounded border border-slate-850"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* DRAFTS WORKFLOW PANEL TAB */}
        {activeTab === 'drafts' && (
          <div className="space-y-6 animate-fade-in">
            <div className="space-y-1">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                <Bookmark className="w-3.5 h-3.5 text-indigo-400" />
                Draft Manager
              </h3>
              <p className="text-xs text-slate-400 leading-normal">
                Save your current configuration to local storage or download it as a backup template file to reload later.
              </p>
            </div>

            {/* Save Form */}
            <div className="bg-slate-950/40 border border-slate-800 p-4 rounded-xl space-y-3">
              <label htmlFor="draft-name-input" className="text-[10px] text-slate-400 uppercase font-semibold tracking-wider block">
                Save Active Design
              </label>
              <div className="flex gap-2">
                <input
                  id="draft-name-input"
                  type="text"
                  placeholder={
                    `${settings.textLeft}${settings.showAmp ? settings.textAmp : ''}${settings.textRight} Style`.trim() || 'Custom Logo Design'
                  }
                  value={newDraftName}
                  onChange={(e) => setNewDraftName(e.target.value)}
                  className="flex-1 bg-slate-900 border border-slate-800 text-slate-200 text-xs px-3 py-2 rounded-lg focus:outline-none focus:border-indigo-500 font-medium"
                />
                <button
                  onClick={() => {
                    const finalName = newDraftName.trim() || `${settings.textLeft}${settings.showAmp ? ' ' + settings.textAmp + ' ' : ''}${settings.textRight} Design`.trim() || 'My Logo Design';
                    saveDraft(finalName);
                    setNewDraftName('');
                  }}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs px-3 rounded-lg flex items-center justify-center gap-1.5 active:scale-95 transition-all duration-150 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Save
                </button>
              </div>
            </div>

            {/* Saved Library */}
            <div className="space-y-2.5">
              <span className="text-[10px] text-slate-400 uppercase font-semibold tracking-wider block">
                Saved Drafts ({drafts.length})
              </span>
              
              {drafts.length === 0 ? (
                <div className="text-center py-6 px-4 rounded-xl border border-dashed border-slate-800 text-slate-500">
                  <Bookmark className="w-6 h-6 mx-auto mb-2 text-slate-600 stroke-[1.5]" />
                  <p className="text-xs">No saved drafts yet in this session.</p>
                  <p className="text-[10px] mt-1 text-slate-600">Save your current work above to see it here.</p>
                </div>
              ) : (
                <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                  {drafts.map((draft) => (
                    <div 
                      key={draft.id} 
                      className="bg-slate-950/60 p-3 rounded-xl border border-slate-850 flex items-center justify-between gap-3 group hover:border-slate-750 transition-all duration-150"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold text-slate-200 truncate">{draft.name}</p>
                        <span className="text-[9px] text-slate-500 font-mono flex items-center gap-1 mt-0.5">
                          <Calendar className="w-3" />
                          {draft.updatedAt}
                        </span>
                      </div>
                      <div className="flex gap-1.5 shrink-0">
                        <button
                          onClick={() => loadDraft(draft.id)}
                          className="px-2 py-1 bg-slate-800 hover:bg-indigo-650 text-[10px] font-bold uppercase rounded text-slate-300 hover:text-white transition-all cursor-pointer"
                        >
                          Load
                        </button>
                        <button
                          onClick={() => deleteDraft(draft.id)}
                          className="p-1 text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 rounded transition-all cursor-pointer"
                          title="Delete draft"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Backups / Portability */}
            <div className="space-y-3.5 pt-4 border-t border-slate-800">
              <span className="text-[10px] text-slate-400 uppercase font-semibold tracking-wider block">
                Portability & Backups
              </span>

              {/* JSON Formula Actions */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={exportDraftAsJson}
                  className="bg-slate-800 hover:bg-slate-750 text-slate-300 font-semibold text-xs px-3 py-2 rounded-lg border border-slate-750 transition-all duration-150 flex items-center justify-center gap-1.5 active:scale-95 cursor-pointer"
                  title="Download the current logo values as a backup file"
                >
                  <FileDown className="w-3.5 h-3.5 text-indigo-400" />
                  Backup File
                </button>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="bg-slate-800 hover:bg-slate-750 text-slate-300 font-semibold text-xs px-3 py-2 rounded-lg border border-slate-750 transition-all duration-150 flex items-center justify-center gap-1.5 active:scale-95 cursor-pointer"
                  title="Upload a saved logo design file to continue editing"
                >
                  <FileUp className="w-3.5 h-3.5 text-indigo-400" />
                  Restore File
                </button>
              </div>

              {/* Drag-and-drop box for configuration templates */}
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-xl p-4 text-center cursor-pointer transition-all duration-200 flex flex-col items-center justify-center gap-1.5
                  ${isDragging 
                    ? 'border-indigo-500 bg-indigo-500/5 text-indigo-400' 
                    : 'border-slate-800 hover:border-slate-700 bg-slate-950/20 text-slate-400'}`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".json"
                  onChange={handleFileChange}
                  className="hidden"
                  aria-label="Upload logo configuration backup"
                />
                <FileUp className={`w-6 h-6 ${isDragging ? 'text-indigo-400' : 'text-slate-500'} stroke-[1.5]`} />
                <span className="text-xs font-medium">Drag & Drop Logo Formula</span>
                <span className="text-[10px] text-slate-500">or click to browse (.json files)</span>
              </div>

              {importFeedback && (
                <div className={`p-2.5 rounded-lg text-xs font-semibold text-center leading-normal animate-pulse
                  ${importFeedback.success 
                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                    : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'}`}
              >
                {importFeedback.message}
              </div>
              )}
            </div>
          </div>
        )}

        {/* EXPORT WORKFLOW PANEL TAB */}
        {activeTab === 'export' && (
          <div className="space-y-6 animate-fade-in">
            <div className="space-y-1.5">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                Production-Ready Exports
              </h3>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Export files generated strictly in code with 100% vector fidelity. Your logo represents clean scalable formulas ready for website integration.
              </p>
            </div>

            {/* Standard SVG downloads */}
            <div className="space-y-3.5 pt-1">
              {/* Responsive Browser Safe SVG button */}
              <button
                onClick={() => exportAsSvg(true)}
                className="w-full bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-medium text-xs px-4 py-3 rounded-xl shadow-md cursor-pointer transition-all duration-200 flex items-center justify-center gap-2 group active:scale-[0.99]"
              >
                <Download className="w-4 h-4 text-white group-hover:translate-y-0.5 transition-transform" />
                Download Vector SVG (Recommended)
              </button>

              {/* Standard classic SVG button for graphics design tool packages */}
              <button
                onClick={() => exportAsSvg(false)}
                className="w-full bg-slate-800 hover:bg-slate-750 text-slate-100 font-semibold text-xs px-4 py-3 rounded-xl border border-slate-700 transition-all duration-150 flex items-center justify-center gap-2 group active:scale-[0.99]"
              >
                <FileText className="w-4 h-4 text-slate-300" />
                Raw Illustrator-Compatible SVG
              </button>

              {/* High resolution PNG compiler */}
              <button
                onClick={exportAsPng}
                className="w-full bg-teal-700 hover:bg-teal-650 text-white font-semibold text-xs px-4 py-3 rounded-xl transition-all duration-150 flex items-center justify-center gap-2 group active:scale-[0.99]"
              >
                <Eye className="w-4 h-4 text-emerald-100" />
                Render & Export High-Res PNG
              </button>
            </div>

            {/* Copy raw SVG / Code snippet view */}
            <div className="space-y-3.5 pt-4 border-t border-slate-800">
              <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest block">Web Developer Integration</span>
              
              {/* Copy SVG code */}
              <button
                onClick={handleCopyCode}
                className={`w-full font-semibold text-xs px-4 py-2.5 rounded-lg border transition-all duration-200 flex items-center justify-center gap-2 active:scale-[0.99]
                  ${copiedStatus 
                    ? 'border-emerald-500 text-emerald-400 bg-emerald-500/5' 
                    : 'border-slate-800 bg-slate-950/40 text-slate-300 hover:bg-slate-950/80 hover:text-white'}`}
              >
                {copiedStatus ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400 animate-pulse" />
                    Copied XML Svg markup!
                  </>
                ) : (
                  <>
                    <Code className="w-4 h-4 text-slate-400" />
                    Copy SVG Vector Markup
                  </>
                )}
              </button>
            </div>

            {/* Quick React copy integration code block */}
            <div className="space-y-2 pt-2 bg-slate-950/60 p-4 rounded-xl border border-slate-850">
              <span className="text-[9px] font-mono text-slate-500 uppercase block tracking-wider">React Functional Component usage</span>
              <pre className="text-[10px] text-slate-400 overflow-x-auto leading-relaxed block font-mono bg-slate-950 p-2.5 rounded-lg border border-slate-800 scrollbar-none select-all">
{`const EdisonAmpLogo = () => (
  // Paste copied SVG markup from clipboard
);`}
              </pre>
            </div>
          </div>
        )}
      </div>

      {/* Grid overlay toggle bar inside panel footer */}
      <div className="px-6 py-4.5 border-t border-slate-800 bg-slate-950 flex items-center justify-between">
        <label htmlFor="footer-grid-toggle" className="text-xs font-semibold text-slate-400 flex items-center gap-2 cursor-pointer select-none">
          <Grid className="w-4 h-4 text-slate-500" />
          Technical Grid Overlay
        </label>
        <button
          id="footer-grid-toggle"
          type="button"
          onClick={() => updateSetting('showGrid', !settings.showGrid)}
          className={`px-3 py-1 text-[10px] font-bold uppercase rounded-md transition-all border duration-200
            ${settings.showGrid
              ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500'
              : 'bg-transparent text-slate-500 border-slate-800 hover:border-slate-700'}`}
        >
          {settings.showGrid ? 'Visible' : 'Hidden'}
        </button>
      </div>
    </div>
  );
}
