
import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { SiteSettings, CarouselSlide } from '../types';
import { CAROUSEL_SLIDES } from '../data/mockData';

interface SettingsContextType {
  settings: SiteSettings;
  updateSettings: (newSettings: Partial<SiteSettings>) => void;
  updateSlide: (id: number, slide: Partial<CarouselSlide>) => void;
  resetToDefaults: () => void;
}

const defaultSettings: SiteSettings = {
  siteName: "rBayStore",
  logoUrl: null, // null means use the SVG Component
  heroSlides: CAROUSEL_SLIDES,
};

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const SettingsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<SiteSettings>(defaultSettings);

  // Load from LocalStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('rbay_site_settings');
    if (saved) {
      try {
        setSettings(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse settings", e);
      }
    }
  }, []);

  // Save to LocalStorage on change
  useEffect(() => {
    localStorage.setItem('rbay_site_settings', JSON.stringify(settings));
  }, [settings]);

  const updateSettings = (newSettings: Partial<SiteSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  const updateSlide = (id: number, updatedSlide: Partial<CarouselSlide>) => {
    setSettings(prev => ({
      ...prev,
      heroSlides: prev.heroSlides.map(slide => 
        slide.id === id ? { ...slide, ...updatedSlide } : slide
      )
    }));
  };

  const resetToDefaults = () => {
    setSettings(defaultSettings);
    localStorage.removeItem('rbay_site_settings');
  };

  return (
    <SettingsContext.Provider value={{ settings, updateSettings, updateSlide, resetToDefaults }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) throw new Error("useSettings must be used within a SettingsProvider");
  return context;
};
