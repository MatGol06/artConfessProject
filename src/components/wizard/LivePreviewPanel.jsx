import React from 'react';
import { Heart } from 'lucide-react';

const LivePreviewPanel = ({ formData, theme }) => {
  return (
    <div
      className="rounded-3xl overflow-hidden border shadow-2xl transition-all duration-500"
      style={{
        backgroundColor: theme?.bg || '#FFF8FB',
        borderColor: theme?.primary || '#F8BBD9',
      }}
    >
      {/* Preview Header */}
      <div
        className="px-4 py-3 flex items-center gap-2 border-b"
        style={{ borderColor: theme?.primary || '#F8BBD9', backgroundColor: theme?.surface || '#fff' }}
      >
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-400" />
          <div className="w-3 h-3 rounded-full bg-yellow-400" />
          <div className="w-3 h-3 rounded-full bg-green-400" />
        </div>
        <span className="text-xs opacity-50 ml-auto" style={{ color: theme?.text }}>
          artgallery.app/view/preview
        </span>
      </div>

      {/* Watermark */}
      <div className="relative px-6 py-8 overflow-hidden">
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
          style={{ opacity: 0.06 }}
        >
          <span
            className="text-6xl font-black tracking-widest"
            style={{ color: theme?.accent || '#EC4899' }}
          >
            {formData.watermark_text || 'GALLERY'}
          </span>
        </div>

        {/* Entrance preview */}
        <div className="text-center relative z-10">
          <Heart
            size={28}
            fill="currentColor"
            className="mx-auto mb-3 animate-pulse"
            style={{ color: theme?.accent || '#EC4899' }}
          />
          <h2
            className="text-2xl font-bold mb-1"
            style={{
              fontFamily: 'Cormorant Garamond, serif',
              color: theme?.text || '#2D2D2D',
            }}
          >
            The Gallery of{' '}
            <span style={{ color: theme?.accent || '#EC4899' }}>
              {formData.receiver_name || 'You'}
            </span>
          </h2>
          <p className="text-xs opacity-60 mb-4" style={{ color: theme?.text }}>
            An exhibition of unspoken thoughts.
          </p>

          {/* Room preview cards */}
          <div className="space-y-2 text-left">
            {[
              { label: '🖼 Room 1', value: formData.room_one_title || 'The First Sketch' },
              { label: '🎵 Room 2', value: formData.room_two_title || 'The Soundtrack' },
              { label: '💬 Room 3', value: 'Inspiration & Quotes' },
              { label: '✉️ Room 4', value: formData.room_four_title || 'The Letter' },
              { label: '💖 Room 5', value: 'The Confession' },
            ].map((room) => (
              <div
                key={room.label}
                className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs"
                style={{ backgroundColor: theme?.surface || '#fff', border: `1px solid ${theme?.primary || '#F8BBD9'}` }}
              >
                <span>{room.label}</span>
                <span className="opacity-60" style={{ color: theme?.text }}>—</span>
                <span className="font-medium" style={{ color: theme?.accent }}>{room.value}</span>
              </div>
            ))}
          </div>

          {/* Sign off */}
          {formData.sender_name && (
            <p className="mt-4 text-xs italic opacity-50" style={{ color: theme?.text }}>
              — {formData.sender_name}
            </p>
          )}
        </div>
      </div>

      {/* Footer */}
      <div
        className="px-4 py-3 text-center border-t"
        style={{ borderColor: theme?.primary || '#F8BBD9', backgroundColor: theme?.surface || '#fff' }}
      >
        <p className="text-xs opacity-40" style={{ color: theme?.text }}>
          Live Preview • Akan dikemaskini semasa anda menaip
        </p>
      </div>
    </div>
  );
};

export default LivePreviewPanel;
