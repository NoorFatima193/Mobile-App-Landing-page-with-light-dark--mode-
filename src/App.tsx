import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar/page'
import Footer from './components/Footer/page'

import Home from './pages/Home/page'
import Features from './pages/Features/page'
import About from './pages/About/page'
import Contact from './pages/Contact/page'
import Login from './pages/Login/page'
import Register from './pages/Register/page'
import Dashboard from './pages/Dashboard/page'
import Cart from './pages/Cart/page'
import Reviews from './pages/Reviews/page'
import Profile from './pages/Profile/page'

function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen">
        <Navbar />

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/features" element={<Features />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Register />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
