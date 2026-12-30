import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { CosmicBackground } from './components/CosmicBackground';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { TheOSPage } from './pages/TheOSPage';
import { GamingPage } from './pages/GamingPage';
import { AIHubPage } from './pages/AIHubPage';
import { SecurityPage } from './pages/SecurityPage';
import { FeaturesPage } from './pages/FeaturesPage';
import { DownloadPage } from './pages/DownloadPage';
import { CommunityPage } from './pages/CommunityPage';

export function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <CosmicBackground />
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/os" element={<TheOSPage />} />
            <Route path="/gaming" element={<GamingPage />} />
            <Route path="/ai-hub" element={<AIHubPage />} />
            <Route path="/security" element={<SecurityPage />} />
            <Route path="/features" element={<FeaturesPage />} />
            <Route path="/download" element={<DownloadPage />} />
            <Route path="/community" element={<CommunityPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
