import { Routes, Route } from 'react-router';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { HomePage } from './pages/HomePage';
import {CheckoutPage} from './pages/checkout/CheckoutPage';
import { Orders } from './pages/Orders';
import { Tracking } from './pages/Tracking';
import { NotFoundPage } from './pages/NotFoundPage';
import './App.css';
function App() {

    const [carts, setCarts] = useState([]);
  useEffect (()=>{
    axios.get('/api/cart-items?expand=product')
    .then((response)=>{
      setCarts(response.data);
    });
  }, [])
  
  return (
    <>
    <Routes>
      <Route index element={<HomePage carts={carts}></HomePage>}/>
      <Route path="checkout" element={<CheckoutPage carts={carts}></CheckoutPage>}/>
      <Route path="orders" element={<Orders carts={carts}></Orders>}/>
      <Route path="tracking" element={<Tracking></Tracking>}/>
      <Route path="*" element={<NotFoundPage></NotFoundPage>}/>
    </Routes>
    </>
  )
}

export default App
