import { useState, useEffect } from 'react';
import { getGalleryById } from '../lib/supabase';
import { DEMO_GALLERY } from '../data/galleryData';

/**
 * Custom hook untuk fetch gallery data dari Supabase
 * @param {string} id - Gallery ID dari URL params
 * @returns {{ gallery, loading, error }}
 */
export function useGallery(id) {
  const [gallery, setGallery] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }

    // Kalau demo mode, guna default data
    if (id === 'demo') {
      setGallery(DEMO_GALLERY);
      setLoading(false);
      return;
    }

    // Fetch dari Supabase
    async function fetchGallery() {
      setLoading(true);
      setError(null);

      const { data, error: fetchError } = await getGalleryById(id);

      if (fetchError) {
        setError('Gallery tidak dijumpai. Sila semak link anda.');
        setGallery(null);
      } else {
        setGallery(data);
      }

      setLoading(false);
    }

    fetchGallery();
  }, [id]);

  return { gallery, loading, error };
}
