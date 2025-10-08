import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import AddProduct from './pages/AddProduct';
import Marketplace from './pages/Marketplace';
import BatchView from './pages/BatchView';
import Checkout from './pages/Checkout';
import Scanner from './pages/Scanner';
import './styles.css';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow">
          <div className="max-w-6xl mx-auto py-4 px-6 flex items-center justify-between">
            <h1 className="text-xl font-semibold">Crypsia</h1>
            <nav className="space-x-4">
              <Link className="text-sm text-gray-600" to="/">Home</Link>
              <Link className="text-sm text-gray-600" to="/market">Marketplace</Link>
              <Link className="text-sm text-gray-600" to="/add">Add Product</Link>
              <Link className="text-sm text-gray-600" to="/scanner">Scan QR</Link>
            </nav>
          </div>
        </header>
        <main className="max-w-6xl mx-auto p-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/add" element={<AddProduct />} />
            <Route path="/market" element={<Marketplace />} />
            <Route path="/batch/:id" element={<BatchView />} />
            <Route path="/checkout/:batchId" element={<Checkout />} />
            <Route path="/scanner" element={<Scanner />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

createRoot(document.getElementById('root')).render(<App />);
