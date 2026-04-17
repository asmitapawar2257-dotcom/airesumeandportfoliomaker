import { Routes, Route } from 'react-router-dom'
import { ResumeProvider } from './context/ResumeContext'
import LandingPage from './pages/LandingPage'
import BuilderPage from './pages/BuilderPage'
import PreviewPage from './pages/PreviewPage'
import PortfolioPage from './pages/PortfolioPage'

function App() {
  return (
    <ResumeProvider>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/builder" element={<BuilderPage />} />
        <Route path="/preview" element={<PreviewPage />} />
        <Route path="/portfolio" element={<PortfolioPage />} />
      </Routes>
    </ResumeProvider>
  )
}

export default App
