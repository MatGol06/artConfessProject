import React, { useRef, useState } from 'react';
import { uploadImage } from '../../lib/supabase';

const ImageUploader = ({ label, hint, value, onUpload, fieldName }) => {
  const inputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(value || null);
  const [error, setError] = useState(null);

  const handleFile = async (file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Sila pilih fail gambar (JPG, PNG, WEBP)');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError('Gambar terlalu besar. Maksimum 5MB.');
      return;
    }

    setError(null);
    setIsUploading(true);

    // Show local preview immediately
    const localUrl = URL.createObjectURL(file);
    setPreviewUrl(localUrl);

    // Upload to Supabase
    const { url, error: uploadError } = await uploadImage(file);

    if (uploadError) {
      // Fallback: use local URL for demo mode
      console.warn('Upload failed, using local URL:', uploadError);
      onUpload(fieldName, localUrl);
    } else {
      onUpload(fieldName, url);
    }

    setIsUploading(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    handleFile(file);
  };

  const handleChange = (e) => {
    const file = e.target.files[0];
    handleFile(file);
  };

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm font-bold text-secondary-text">{label}</label>
      )}
      {hint && (
        <p className="text-xs text-secondary-text/70">{hint}</p>
      )}

      <div
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={`relative cursor-pointer rounded-2xl border-2 border-dashed transition-all duration-200 overflow-hidden ${
          isDragging
            ? 'border-accent bg-accent/10 scale-[1.02]'
            : previewUrl
            ? 'border-accent/40 bg-surface/50'
            : 'border-primary/50 bg-surface/30 hover:border-accent/60 hover:bg-accent/5'
        }`}
        style={{ minHeight: previewUrl ? '180px' : '120px' }}
      >
        {previewUrl ? (
          <>
            <img
              src={previewUrl}
              alt="Preview"
              className="w-full h-48 object-cover"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="text-white font-medium text-sm bg-black/60 px-3 py-1.5 rounded-full">
                🔄 Tukar Gambar
              </span>
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center py-8 px-4 text-center">
            {isUploading ? (
              <>
                <div className="w-10 h-10 border-4 border-accent/30 border-t-accent rounded-full animate-spin mb-3" />
                <p className="text-sm text-secondary-text">Uploading...</p>
              </>
            ) : (
              <>
                <div className="w-12 h-12 rounded-full bg-primary/30 flex items-center justify-center mb-3">
                  <svg className="w-6 h-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <p className="text-sm font-medium text-text-main">Drop gambar di sini</p>
                <p className="text-xs text-secondary-text mt-1">atau klik untuk pilih fail</p>
                <p className="text-xs text-secondary-text/60 mt-1">JPG, PNG, WEBP • Maks 5MB</p>
              </>
            )}
          </div>
        )}
      </div>

      {error && (
        <p className="text-xs text-red-400">{error}</p>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleChange}
        className="hidden"
      />
    </div>
  );
};

export default ImageUploader;
