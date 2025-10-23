import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';

import Home from './Home'
import CardPage from './CardPage'
import NotFound from './NotFound';

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/card/:id" element={<CardPage />} />
         <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;
