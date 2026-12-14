import React from 'react';
import { Routes, Route } from 'react-router-dom';
import ScrollyExperience from './components/ScrollyExperience';

export default function App() {
  return (
    <div className="min-h-screen bg-[#020a19] text-[#d5e0ff] font-sans selection:bg-[#d5e0ff] selection:text-[#020a19] w-full overflow-x-hidden">
      <Routes>
        <Route path="/" element={<ScrollyExperience />} />
        <Route path="/about" element={<ScrollyExperience />} />
        <Route path="/projects" element={<ScrollyExperience />} />
        <Route path="*" element={<ScrollyExperience />} />
      </Routes>
    </div>
  );
}
