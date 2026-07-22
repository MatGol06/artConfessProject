// ============================================
// DEFAULT / DEMO DATA
// Digunakan apabila tiada data dari Supabase
// (contoh: /view/demo route)
// ============================================

export const DEMO_GALLERY = {
  id: 'demo',

  // Identiti
  receiver_name: 'Wawa',
  sender_name: 'An Ordinary Guy',
  watermark_text: 'WAWA',

  // Tema — Pink Romance (default)
  theme_name: 'pink-romance',
  theme_bg: '#FFF8FB',
  theme_surface: '#FFFFFF',
  theme_primary: '#F8BBD9',
  theme_accent: '#EC4899',
  theme_text: '#2D2D2D',

  // Room 1
  room_one_title: 'The First Sketch',
  room_one_text: 'Every masterpiece begins with a single line. A rough idea, a sudden inspiration. This is where our story began — simple, quiet, yet filled with endless potential.',
  room_one_image_url: null,

  // Room 2
  room_two_title: 'The Soundtrack',
  room_two_text: 'There are melodies that, when heard, seem to stop time entirely. This song never fails to remind me of you.',
  room_two_song_url: null,

  // Room 3
  room_three_quote1: '"Your smile lights up the darkest rooms, and every moment feels like poetry."',
  room_three_quote2: '"You are my favorite thought."',
  room_three_image1_url: null,
  room_three_image2_url: null,
  room_three_image3_url: null,

  // Room 4
  room_four_title: 'A Digital Sketchbook',
  letter_salutation: 'Dear Wawa,',
  letter_body: "You came into my life unexpectedly — at a time when I had almost lost my trust in love.\n\nThen I met you.\n\nWithout even realizing it, you gave me a reason to become a better person. You made me want to grow, to improve myself, and to become a better version of who I was yesterday.\n\nYou always tell me that I'm special, but honestly, I still see myself as just an ordinary guy. Yet somehow, whenever I'm with you, you make me feel like I can be someone better.",
  letter_highlight_bold: 'I like you, Wawa.',
  letter_highlight_italic: 'More than just a friend.',
  letter_ending: "I'm not asking you to answer me today. Take all the time you need. I simply wanted to be honest about how I feel.\n\nNo matter what your answer may be, thank you for coming into my life.",
  letter_sign_off: '— From an ordinary guy who found something extraordinary in you.',

  // Room 5
  confession_name: 'Wawa...',
  confession_text1: 'I really like you.',
  confession_text2: 'Would you be my girlfriend?',

  // Meta
  view_count: 0,
};

// ============================================
// PRESET THEMES
// ============================================

export const THEMES = [
  {
    id: 'pink-romance',
    name: 'Pink Romance',
    emoji: '🌸',
    bg: '#FFF8FB',
    surface: '#FFFFFF',
    primary: '#F8BBD9',
    accent: '#EC4899',
    text: '#2D2D2D',
  },
  {
    id: 'dark-luxe',
    name: 'Dark Luxe',
    emoji: '🖤',
    bg: '#0D0D0D',
    surface: '#1A1A1A',
    primary: '#2A2A2A',
    accent: '#C084FC',
    text: '#F5F5F5',
  },
  {
    id: 'blue-ocean',
    name: 'Blue Ocean',
    emoji: '🌊',
    bg: '#F0F7FF',
    surface: '#FFFFFF',
    primary: '#BAE0FD',
    accent: '#2563EB',
    text: '#1E293B',
  },
  {
    id: 'forest-sage',
    name: 'Forest Sage',
    emoji: '🌿',
    bg: '#F0F7F4',
    surface: '#FFFFFF',
    primary: '#BBF7D0',
    accent: '#16A34A',
    text: '#1C2B1E',
  },
  {
    id: 'golden-hour',
    name: 'Golden Hour',
    emoji: '✨',
    bg: '#FFFBF0',
    surface: '#FFFFFF',
    primary: '#FDE68A',
    accent: '#D97706',
    text: '#292524',
  },
];
