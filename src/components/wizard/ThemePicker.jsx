import React from 'react';
import { THEMES } from '../../data/galleryData';

const ThemePicker = ({ selectedTheme, onSelect }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {THEMES.map((theme) => {
        const isSelected = selectedTheme === theme.id;
        return (
          <button
            key={theme.id}
            type="button"
            onClick={() => onSelect(theme)}
            className={`relative rounded-2xl p-4 text-left transition-all duration-300 border-2 group ${
              isSelected
                ? 'border-accent shadow-[0_0_25px_rgba(236,72,153,0.35)] scale-105'
                : 'border-primary/30 hover:border-accent/50 hover:scale-102'
            }`}
            style={{ backgroundColor: theme.bg }}
          >
            {/* Selected Badge */}
            {isSelected && (
              <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-accent flex items-center justify-center">
                <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            )}

            {/* Theme Preview */}
            <div className="mb-3 flex gap-2">
              <div
                className="w-8 h-8 rounded-full border-2 border-white/50 shadow-md"
                style={{ backgroundColor: theme.accent }}
              />
              <div
                className="w-8 h-8 rounded-full border-2 border-white/50 shadow-md"
                style={{ backgroundColor: theme.primary }}
              />
              <div
                className="w-8 h-8 rounded-full border-2 border-white/50 shadow-md"
                style={{ backgroundColor: theme.surface }}
              />
            </div>

            {/* Mini card preview */}
            <div
              className="rounded-xl p-3 mb-3"
              style={{ backgroundColor: theme.surface, border: `1px solid ${theme.primary}` }}
            >
              <div
                className="text-xs font-bold mb-1"
                style={{ color: theme.accent }}
              >
                {theme.emoji} Sample Card
              </div>
              <div
                className="text-xs"
                style={{ color: theme.text, opacity: 0.7 }}
              >
                Preview text...
              </div>
            </div>

            {/* Name */}
            <p className="font-bold text-sm" style={{ color: theme.text }}>
              {theme.emoji} {theme.name}
            </p>
          </button>
        );
      })}
    </div>
  );
};

export default ThemePicker;
