import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { HomePage } from './pages/HomePage';
import { SquadPage } from './pages/SquadPage';
import { ShopHomePage } from './pages/ShopHomePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ProposalPage } from './pages/ProposalPage';

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/proposal" element={<ProposalPage />} />
          <Route path="/teams/men/squad" element={<SquadPage />} />
          <Route path="/shop" element={<ShopHomePage />} />
          <Route path="/shop/products/:slug" element={<ProductDetailPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}
