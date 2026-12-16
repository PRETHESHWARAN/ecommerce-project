import { HomePage } from './pages/HomePage'
import { Routes, Route } from 'react-router'
import './App.css'
function App() {

  return (
    <>
    <Routes>
      <Route index element={<HomePage></HomePage>}/>
      <Route path="checkout" element={<div>this is from second route/ page</div>}/>
    </Routes>
    </>
  )
}

export default App
