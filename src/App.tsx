import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import MessagePage from './pages/MessagePage'
import UrlPage from './pages/UrlPage'
import ImagePage from './pages/ImagePage'
import History from './pages/History'
import Safety from './pages/Safety'

// HashRouter keeps every route working on GitHub Pages and Vercel without server rewrites.
export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="message" element={<MessagePage />} />
          <Route path="url" element={<UrlPage />} />
          <Route path="image" element={<ImagePage />} />
          <Route path="history" element={<History />} />
          <Route path="safety" element={<Safety />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}
