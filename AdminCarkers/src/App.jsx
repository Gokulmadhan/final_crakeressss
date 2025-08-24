import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import AdminPanel from './Pages/Crakersproducts';
// import Home from './Pages/Home';
import React from 'react';
import Navbar from './components/nav';
import OrdersList from './Pages/OrdersList';

function App() {
  return (
    <Router>
      <Navbar />
      <div className="p-4">
        <Routes>
          {/* <Route path="/" element={<Home />} /> */}
          <Route path="/Crakersproducts" element={<AdminPanel />} />
          <Route path="/orders" element={<OrdersList />} />
          {/* <Route path="/contact" element={<Contact />} /> */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;
