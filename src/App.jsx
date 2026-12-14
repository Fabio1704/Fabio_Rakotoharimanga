import React from 'react';
import { Routes, Route } from 'react-router-dom';
import ScrollyExperience from './components/ScrollyExperience';

export default function App() {
  return (
    <div className="min-h-screen bg-[#060911] text-[#f8fafc] font-sans selection:bg-[#10b981] selection:text-[#060911] w-full overflow-x-hidden">
      <Routes>
        <Route path="/" element={<ScrollyExperience />} />
        <Route path="/about" element={<ScrollyExperience />} />
        <Route path="/projects" element={<ScrollyExperience />} />
        <Route path="*" element={<ScrollyExperience />} />
      </Routes>
    </div>
  );
}
