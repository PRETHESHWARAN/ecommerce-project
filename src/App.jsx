import { Routes, Route } from 'react-router';
import { HomePage } from './pages/HomePage';
import {CheckoutPage} from './pages/checkout/CheckoutPage';
import { Orders } from './pages/Orders';
import './App.css';
function App() {

  return (
    <>
    <Routes>
      <Route index element={<HomePage></HomePage>}/>
      <Route path="checkout" element={<CheckoutPage></CheckoutPage>}/>
      <Route path="orders" element={<Orders></Orders>}/>
    </Routes>
    </>
  )
}

export default App
