import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import ItemsPage from './pages/ItemsPage';
import VariantsPage from './pages/VariantsPage';
import SalesPage from './pages/SalesPage';
import './App.css';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<ItemsPage />} />
        <Route path="/items" element={<ItemsPage />} />
        <Route path="/variants" element={<VariantsPage />} />
        <Route path="/sales" element={<SalesPage />} />
      </Routes>
    </Layout>
  );
}

export default App;