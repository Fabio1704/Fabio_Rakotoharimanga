import React from 'react';
import { Routes, Route } from 'react-router-dom';
import CityPortfolio from './components/CityPortfolio';

export default function App() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden font-sans">
      <Routes>
        <Route path="/" element={<CityPortfolio />} />
        <Route path="/about" element={<CityPortfolio />} />
        <Route path="/projects" element={<CityPortfolio />} />
        <Route path="*" element={<CityPortfolio />} />
      </Routes>
    </div>
  );
}
