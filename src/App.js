import React from 'react';
import News from './components/News';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { UserProvider } from './UserContext';
import './App.css'; 


import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './components/Home'; 
import About from './components/About'; 
import Register from './components/Register'; 

function App() {
  return (
    <UserProvider>
      <Router>
        <div className="app-wrapper">
          <Navbar />
          <div className="main-content">
          <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/news" element={<News />} />  {/* <-- ADD THIS LINE */}
  <Route path="/about" element={<About />} />
  <Route path="/register" element={<Register />} />
</Routes>
          </div>
          <Footer />
        </div>
      </Router>
    </UserProvider>
  );
}

export default App;