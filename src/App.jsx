import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from './Components/Navbar';
import Products from './Pages/Products';
import Footer from './Components/Footer';
import { useContext } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import React from "react";
import Cart from "./Pages/Cart";   // ✅ path must be correct
import ContextProvider from './Features/ContextProvider';


function App() {
  return (
    <>
    <ContextProvider>
    <BrowserRouter>
      <Navbar />
        <Routes>
            <Route path="/" element={<Products></Products>}></Route>
            <Route path="/cart" element={<Cart></Cart>}></Route>
        </Routes>
      <Footer />
      </BrowserRouter>
      </ContextProvider>
    </>
  )
}

export default App

