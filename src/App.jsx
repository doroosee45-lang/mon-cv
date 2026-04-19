import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/footer';
import Home from './Mon CV/HomePage';
import Competences from './Mon CV/Competences';
import Experiences from './Mon CV/Experiences';
import Formations from './Mon CV/Formations';
import AboutPage from './Mon CV/AboutPages';  // ← Correction : AboutPage au lieu de AboutPages
import ProjectsPage from './Mon CV/ProjectsPage';
import ContactPage from './Mon CV/ContactPage';


export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/competences" element={<Competences />} />
        <Route path="/experiences" element={<Experiences />} />
        <Route path="/formations" element={<Formations />} />
        <Route path="/about" element={<AboutPage />} />  {/* ← Utilisez AboutPage ici */}
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        
      </Routes>

      <Footer />  
    </>
  );
}