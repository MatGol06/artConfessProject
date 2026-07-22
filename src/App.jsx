import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import CreatePage from './pages/CreatePage'
import GalleryPage from './pages/GalleryPage'
import SharePage from './pages/SharePage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Landing page — home */}
        <Route path="/" element={<LandingPage />} />
        
        {/* Multi-step wizard — create gallery */}
        <Route path="/create" element={<CreatePage />} />
        
        {/* Gallery view — dynamic data from Supabase */}
        <Route path="/view/:id" element={<GalleryPage />} />

        {/* Share page — after gallery is created */}
        <Route path="/share" element={<SharePage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
