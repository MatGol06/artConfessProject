import React, { createContext, useContext, useState } from 'react';
import { DEMO_GALLERY } from '../data/galleryData';

// ============================================
// Gallery Context
// Distribute gallery data ke semua sections
// ============================================

const GalleryContext = createContext(null);

export function GalleryProvider({ children, initialData = null }) {
  const [gallery, setGallery] = useState(initialData || DEMO_GALLERY);

  return (
    <GalleryContext.Provider value={{ gallery, setGallery }}>
      {children}
    </GalleryContext.Provider>
  );
}

/**
 * Custom hook untuk access gallery data dari mana-mana component
 * @returns {{ gallery: Object }}
 */
export function useGalleryContext() {
  const ctx = useContext(GalleryContext);
  if (!ctx) throw new Error('useGalleryContext must be used inside GalleryProvider');
  return ctx;
}
