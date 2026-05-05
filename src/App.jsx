import { useState } from "react";
import { useEffect } from "react";
import { BrowserRouter, Routes, Route, HashRouter} from 'react-router-dom';
import React from "react";
import AOS from 'aos';
import 'aos/dist/aos.css';
import './App.css';
import Nav from './components/Nav';
import About from './components/About';
import Footer from './components/Footer';
import Home from './components/Home';
import Login from './components/Login';
import Product from './components/Product';

function App () {

  useEffect (() => {
    AOS.init({
      duration: 1000,
      once: false,
      easing: "ease-in-out",
    });
  } , [] ) ;

  return(

    <HashRouter>
      <Nav /> 
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/product" element={<Product />} />
        <Route path="/login" element={<Login />} />
      </Routes>
      <Footer />
    </HashRouter>

  );
}

export default App;