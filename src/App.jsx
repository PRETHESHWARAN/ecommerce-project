import { Routes, Route } from 'react-router';
import { HomePage } from './pages/HomePage';
import {CheckoutPage} from './pages/checkout/CheckoutPage';
import { Orders } from './pages/Orders';
import { Tracking } from './pages/Tracking';
import { NotFoundPage } from './pages/NotFoundPage';
import './App.css';
function App() {

  return (
    <>
    <Routes>
      <Route index element={<HomePage></HomePage>}/>
      <Route path="checkout" element={<CheckoutPage></CheckoutPage>}/>
      <Route path="orders" element={<Orders></Orders>}/>
      <Route path="tracking" element={<Tracking></Tracking>}/>
      <Route path="*" element={<NotFoundPage></NotFoundPage>}/>
    </Routes>
    </>
  )
}

export default App
