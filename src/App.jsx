import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import GalleryPage from './pages/GalleryPage';
import UploadPage from './pages/UploadPage';
import TemplatesPage from './pages/TemplatesPage';
import CustomizerPage from './pages/CustomizerPage';

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/gallery/:id" element={<GalleryPage />} />
        <Route path="/upload" element={<UploadPage />} />
        <Route path="/templates" element={<TemplatesPage />} />
        <Route path="/customizer" element={<CustomizerPage />} />
        <Route path="/customizer/:templateId" element={<CustomizerPage />} />
      </Routes>
    </>
  );
}

export default App;
