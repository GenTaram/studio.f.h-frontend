import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import GlobalStyle from './styles/GlobalStyle';
import Home from './pages/Home/Home';
import Login from './pages/Auth/Login';
import Shop from './pages/Shop/Shop';
import ProductDetail from './pages/Product/ProductDetail'; // 🚨 1. 상세 페이지 불러오기
import About from './pages/About/About';
import Contact from './pages/Contact/Contact';
import Cart from './pages/Cart/Cart'
import { CartProvider } from './context/CartContext'; 
import Signup from './pages/Auth/Signup'; 
import FindPassword from './pages/Auth/FindPassword';
import MyPage from './pages/Auth/MyPage';
import Admin from './pages/Auth/Admin'


function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <GlobalStyle />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/shop/:id" element={<ProductDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/find-password" element={<FindPassword />} />
          <Route path="/mypage" element={<MyPage/>} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;