// App.js
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import MaleProducts from './components/maleproducts';
import FemaleProducts from './components/femaleproducts';
import KidsProducts from './components/kidsproducts';
import './App.css';

function App() {
  const [productList] = useState([
    { pName: 'Denim Jacket', pCategory: 'male', pId: 101, pPrice: 2499, pIsInStock: true },
    { pName: 'Formal Shirt', pCategory: 'male', pId: 102, pPrice: 1499, pIsInStock: true },
    { pName: 'Leather Belt', pCategory: 'male', pId: 103, pPrice: 799, pIsInStock: false },
    { pName: 'Floral Dress', pCategory: 'female', pId: 104, pPrice: 1999, pIsInStock: true },
    { pName: 'Skirt', pCategory: 'female', pId: 105, pPrice: 1299, pIsInStock: false },
    { pName: 'Blouse', pCategory: 'female', pId: 106, pPrice: 999, pIsInStock: true },
    { pName: 'Kids T-shirt', pCategory: 'kids', pId: 107, pPrice: 899, pIsInStock: false },
    { pName: 'Kids Shorts', pCategory: 'kids', pId: 108, pPrice: 699, pIsInStock: true },
    { pName: 'Toy Car', pCategory: 'kids', pId: 109, pPrice: 499, pIsInStock: true },
    { pName: 'Jeans', pCategory: 'male', pId: 110, pPrice: 1799, pIsInStock: true },
    { pName: 'Heels', pCategory: 'female', pId: 111, pPrice: 1599, pIsInStock: true },
    { pName: 'Kids Sneakers', pCategory: 'kids', pId: 112, pPrice: 999, pIsInStock: false },
    { pName: 'Sunglasses', pCategory: 'male', pId: 113, pPrice: 1199, pIsInStock: true },
    { pName: 'Handbag', pCategory: 'female', pId: 114, pPrice: 2499, pIsInStock: false },
    { pName: 'Kids Cap', pCategory: 'kids', pId: 115, pPrice: 299, pIsInStock: true },
  ]);

  const maleProducts = productList.filter(p => p.pCategory === 'male');
  const femaleProducts = productList.filter(p => p.pCategory === 'female');
  const kidsProducts = productList.filter(p => p.pCategory === 'kids');

  return (
    <Router>
      <div className="app-wrapper">
        <header className="app-header">
          <h1>🛍️ LuxeStyle Shopping</h1>
          <nav className="nav-menu">
            <Link to="/male">Men</Link>
            <Link to="/female">Women</Link>
            <Link to="/kids">Kids</Link>
          </nav>
        </header>

        <main className="app-main">
          <Routes>
            <Route path="/male" element={<MaleProducts products={maleProducts} />} />
            <Route path="/female" element={<FemaleProducts products={femaleProducts} />} />
            <Route path="/kids" element={<KidsProducts products={kidsProducts} />} />
          </Routes>
        </main>

        <footer className="app-footer">
          <p>&copy; 2025 LuxeStyle. All rights reserved.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;