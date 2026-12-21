import React from 'react';
import { Routes, Route } from 'react-router-dom';
import DeskExperience from './components/DeskExperience';
import InnerPortfolioPage from './pages/InnerPortfolioPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<DeskExperience />} />
      <Route path="/portfolio-interne" element={<InnerPortfolioPage />} />
      <Route path="/about" element={<InnerPortfolioPage />} />
      <Route path="/projects" element={<InnerPortfolioPage />} />
      <Route path="*" element={<DeskExperience />} />
    </Routes>
  );
}
