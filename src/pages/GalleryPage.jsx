import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Lenis from '@studio-freight/lenis'
import { AnimatePresence } from 'framer-motion'
import LoadingScreen from '../components/LoadingScreen'
import CustomCursor from '../components/CustomCursor'
import Navigation from '../components/Navigation'
import AudioPlayer from '../components/AudioPlayer'
import { GalleryProvider } from '../context/GalleryContext'
import { useGallery } from '../hooks/useGallery'

import Entrance from '../sections/Entrance'
import RoomOne from '../sections/RoomOne'
import RoomTwo from '../sections/RoomTwo'
import RoomThree from '../sections/RoomThree'
import RoomFour from '../sections/RoomFour'
import RoomFive from '../sections/RoomFive'

// ============================================
// Inner component — has access to GalleryProvider
// ============================================
function GalleryContent() {
  const [isLoading, setIsLoading] = useState(true)
  const [currentRoom, setCurrentRoom] = useState(0)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    })

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)

    const handleScroll = () => {
      const scrollY = window.scrollY
      const wh = window.innerHeight
      let room = 0
      if (scrollY > wh * 0.5) room = 1
      if (scrollY > wh * 1.5) room = 2
      if (scrollY > wh * 2.5) room = 3
      if (scrollY > wh * 3.5) room = 4
      if (scrollY > wh * 4.5) room = 5
      setCurrentRoom(room)
    }

    window.addEventListener('scroll', handleScroll)

    return () => {
      lenis.destroy()
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <div className="w-full min-h-screen cursor-none overflow-x-hidden">
      <CustomCursor />
      <AudioPlayer />

      <AnimatePresence>
        {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      {!isLoading && <Navigation currentRoom={currentRoom} />}

      <main>
        <Entrance />
        <RoomOne />
        <RoomTwo />
        <RoomThree />
        <RoomFour />
        <RoomFive />
      </main>
    </div>
  )
}

// ============================================
// Main GalleryPage — fetches data, provides context
// ============================================
function GalleryPage() {
  const { id } = useParams()
  const { gallery, loading, error } = useGallery(id)

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary-pink/30 border-t-accent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-secondary-text font-body">Memuatkan gallery...</p>
        </div>
      </div>
    )
  }

  if (error || !gallery) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <div className="text-6xl mb-4">🖼️</div>
          <h1 className="text-2xl font-heading font-bold text-text-main mb-3">Gallery Tidak Dijumpai</h1>
          <p className="text-secondary-text mb-6">{error || 'Link yang anda masukkan mungkin tidak sah atau telah dipadamkan.'}</p>
          <a
            href="/"
            className="inline-flex items-center gap-2 bg-accent text-white font-bold px-6 py-3 rounded-full hover:bg-accent/90 transition-all"
          >
            ← Kembali ke Laman Utama
          </a>
        </div>
      </div>
    )
  }

  // Apply theme CSS variables dynamically
  const themeStyle = {
    '--color-bg': gallery.theme_bg,
    '--color-surface': gallery.theme_surface,
    '--color-primary': gallery.theme_primary,
    '--color-accent': gallery.theme_accent,
    '--color-text': gallery.theme_text,
  }

  return (
    <GalleryProvider initialData={gallery}>
      <div style={themeStyle}>
        <GalleryContent />
      </div>
    </GalleryProvider>
  )
}

export default GalleryPage
