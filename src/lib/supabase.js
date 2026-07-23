import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, getDoc, doc, updateDoc, increment } from 'firebase/firestore';
import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';

// ============================================
// Firebase Configuration
// ============================================
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// Initialise Firebase (safe for demo mode when keys not set)
let app, db, storage;

const isConfigured = firebaseConfig.apiKey && firebaseConfig.apiKey !== 'your_api_key_here';

if (isConfigured) {
  app = initializeApp(firebaseConfig);
  db = getFirestore(app);
  storage = getStorage(app);
}

// ============================================
// Gallery CRUD Functions
// ============================================

/**
 * Simpan gallery baru ke Firestore
 * @param {Object} galleryData - Data gallery dari form
 * @returns {Object} - { data: { id }, error }
 */
export async function createGallery(galleryData) {
  if (!isConfigured) {
    console.warn('Firebase not configured — running in demo mode');
    return { data: { id: 'demo' }, error: null };
  }

  try {
    const docRef = await addDoc(collection(db, 'galleries'), {
      ...galleryData,
      created_at: new Date().toISOString(),
      view_count: 0,
    });
    return { data: { id: docRef.id }, error: null };
  } catch (err) {
    console.error('Firebase createGallery error:', err);
    return { data: null, error: err };
  }
}

/**
 * Ambil gallery berdasarkan ID
 * @param {string} id - Firestore document ID
 * @returns {Object} - { data, error }
 */
export async function getGalleryById(id) {
  if (!isConfigured || id === 'demo') {
    return { data: null, error: null }; // Will use demo data
  }

  try {
    const docRef = doc(db, 'galleries', id);
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) {
      return { data: null, error: new Error('Gallery tidak dijumpai') };
    }

    return { data: { id: docSnap.id, ...docSnap.data() }, error: null };
  } catch (err) {
    console.error('Firebase getGalleryById error:', err);
    return { data: null, error: err };
  }
}

/**
 * Tambah view count
 * @param {string} id - Firestore document ID
 */
export async function incrementViewCount(id) {
  if (!isConfigured || id === 'demo') return;

  try {
    const docRef = doc(db, 'galleries', id);
    await updateDoc(docRef, { view_count: increment(1) });
  } catch (err) {
    console.warn('Could not increment view count:', err);
  }
}

// ============================================
// Storage Functions (Image Upload)
// ============================================

/**
 * Upload gambar ke Firebase Storage
 * @param {File} file - File object dari input
 * @returns {Object} - { url, error }
 */
export async function uploadImage(file) {
  if (!isConfigured) {
    // Demo mode: return local object URL
    return { url: URL.createObjectURL(file), error: null };
  }

  try {
    const fileName = `gallery-images/${Date.now()}-${Math.random().toString(36).slice(2)}.${file.name.split('.').pop()}`;
    const storageRef = ref(storage, fileName);

    await uploadBytes(storageRef, file);
    const url = await getDownloadURL(storageRef);

    return { url, error: null };
  } catch (err) {
    console.error('Firebase uploadImage error:', err);
    // Fallback: local preview URL
    return { url: URL.createObjectURL(file), error: null };
  }
}
