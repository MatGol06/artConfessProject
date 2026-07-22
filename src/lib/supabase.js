import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// ============================================
// Gallery CRUD Functions
// ============================================

/**
 * Simpan gallery baru ke database
 * @param {Object} galleryData - Data gallery dari form
 * @returns {Object} - { data, error }
 */
export async function createGallery(galleryData) {
  const { data, error } = await supabase
    .from('galleries')
    .insert([galleryData])
    .select()
    .single();

  return { data, error };
}

/**
 * Ambil gallery berdasarkan ID
 * @param {string} id - UUID gallery
 * @returns {Object} - { data, error }
 */
export async function getGalleryById(id) {
  const { data, error } = await supabase
    .from('galleries')
    .select('*')
    .eq('id', id)
    .single();

  return { data, error };
}

/**
 * Increment view count setiap kali gallery dibuka
 * @param {string} id - UUID gallery
 */
export async function incrementViewCount(id) {
  await supabase.rpc('increment_views', { gallery_id: id });
}

// ============================================
// Storage Functions (Image Upload)
// ============================================

/**
 * Upload gambar ke Supabase Storage
 * @param {File} file - File object dari input
 * @param {string} bucket - Nama bucket ('gallery-images')
 * @returns {Object} - { url, error }
 */
export async function uploadImage(file, bucket = 'gallery-images') {
  const fileExt = file.name.split('.').pop();
  const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${fileExt}`;
  const filePath = `uploads/${fileName}`;

  const { error: uploadError } = await supabase.storage
    .from(bucket)
    .upload(filePath, file, {
      cacheControl: '3600',
      upsert: false,
    });

  if (uploadError) return { url: null, error: uploadError };

  const { data } = supabase.storage.from(bucket).getPublicUrl(filePath);

  return { url: data.publicUrl, error: null };
}
