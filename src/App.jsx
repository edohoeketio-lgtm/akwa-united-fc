import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { HomePage } from './pages/HomePage';
import { SquadPage } from './pages/SquadPage';
import { SchedulePage } from './pages/SchedulePage';
import { StandingsPage } from './pages/StandingsPage';
import { Season2025Page } from './pages/Season2025Page';
import { ShopHomePage } from './pages/ShopHomePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ProposalPage } from './pages/ProposalPage';
import { TicketsPage } from './pages/TicketsPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/proposal" element={<ProposalPage />} />
          <Route path="/tickets" element={<TicketsPage />} />
          <Route path="/teams/men/squad" element={<SquadPage />} />
          <Route path="/teams/men/schedule" element={<SchedulePage />} />
          <Route path="/teams/men/standing" element={<StandingsPage />} />
          <Route path="/teams/men/season2025" element={<Season2025Page />} />
          <Route path="/shop" element={<ShopHomePage />} />
          <Route path="/shop/products/:slug" element={<ProductDetailPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}
