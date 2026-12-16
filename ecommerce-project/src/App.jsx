import { HomePage } from './pages/HomePage'
import {CheckoutPage} from './pages/CheckoutPage'
import { Routes, Route } from 'react-router'
import './App.css'
function App() {

  return (
    <>
    <Routes>
      <Route index element={<HomePage></HomePage>}/>
      <Route path="checkout" element={<CheckoutPage></CheckoutPage>}/>
    </Routes>
    </>
  )
}

export default App
