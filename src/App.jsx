import { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import VideoModal from './components/VideoModal'
import LoversRoseModal from './components/LoversRoseModal'
import AlbumDrawer from './components/AlbumDrawer'
import HomePage from './pages/HomePage'
import MusicPage from './pages/MusicPage'
import WorldPage from './pages/WorldPage'
import TourPage from './pages/TourPage'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

function AppShell() {
  const [videoOpen, setVideoOpen] = useState(false)
  const [loversRoseOpen, setLoversRoseOpen] = useState(false)
  const [selectedAlbum, setSelectedAlbum] = useState(null)

  return (
    <div className="min-h-screen bg-[#09080A] text-[#F7F3EC] bg-grain flex flex-col">
      <ScrollToTop />
      <Navbar onOpenLoversRose={() => setLoversRoseOpen(true)} />

      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                onOpenVideo={() => setVideoOpen(true)}
                onOpenLoversRose={() => setLoversRoseOpen(true)}
                onSelectAlbum={setSelectedAlbum}
              />
            }
          />
          <Route
            path="/music"
            element={
              <MusicPage
                onSelectAlbum={setSelectedAlbum}
                onOpenVideo={() => setVideoOpen(true)}
              />
            }
          />
          <Route
            path="/world"
            element={<WorldPage onOpenLoversRose={() => setLoversRoseOpen(true)} />}
          />
          <Route
            path="/tour"
            element={<TourPage onOpenLoversRose={() => setLoversRoseOpen(true)} />}
          />
          <Route
            path="*"
            element={
              <HomePage
                onOpenVideo={() => setVideoOpen(true)}
                onOpenLoversRose={() => setLoversRoseOpen(true)}
                onSelectAlbum={setSelectedAlbum}
              />
            }
          />
        </Routes>
      </main>

      <Footer onOpenLoversRose={() => setLoversRoseOpen(true)} />

      <VideoModal isOpen={videoOpen} onClose={() => setVideoOpen(false)} />
      <LoversRoseModal
        isOpen={loversRoseOpen}
        onClose={() => setLoversRoseOpen(false)}
      />
      <AlbumDrawer
        album={selectedAlbum}
        onClose={() => setSelectedAlbum(null)}
      />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AppShell />
    </BrowserRouter>
  )
}
