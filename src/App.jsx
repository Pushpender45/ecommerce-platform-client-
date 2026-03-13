import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import Products from './pages/Products';
import Login from './pages/Login';
import Register from './pages/Register';
import Categories from './pages/Categories';
import Deals from './pages/Deals';
import Support from './pages/Support';
import Cart from './pages/Cart';
import Profile from './pages/Profile';

// Placeholder for routes not yet implemented
const Placeholder = ({ name }) => (
  <div className="flex items-center justify-center min-h-[60vh] text-slate-500 font-mono italic">
    {name} page coming soon...
  </div>
);

function App() {
  return (
    <Router>
      <Routes>
        {/* Parent Route for general user interface */}
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="products" element={<Products />} />
          <Route path="categories" element={<Categories />} />
          <Route path="deals" element={<Deals />} />
          <Route path="support" element={<Support />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="cart" element={<Cart />} />
          <Route path="profile" element={<Profile />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
