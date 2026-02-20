import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import TechDorseyBackground from './components/InteractiveBackground';

function App() {
  const [currentCurrency, setCurrency] = useState('LSO');

  return (
    <Router>
      <TechDorseyBackground />
      <Routes>
        <Route path="/" element={<HomePage currentCurrency={currentCurrency} setCurrency={setCurrency} />} />
        <Route path="/services" element={<ServicesPage currentCurrency={currentCurrency} setCurrency={setCurrency} />} />
      </Routes>
    </Router>
  );
}

export default App;
