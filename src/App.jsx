import React from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'

import Navpar from './Navpar'
import Carousal from './Carousal'
import Footer from './Footer'
import Categories from './Categories'
import ProductList from './ProductList'
import ContactUs from './ContactUs'
import Signup from './Signup'
import Menu from './Menu'
import About from './About' 

function App() {
  return (
    <Router>
      <div className="App d-flex flex-column min-vh-100">
        <Navpar />
        
        <main className="flex-grow-1" style={{ marginTop: '80px' }}> 
          <Routes>
            <Route path="/" element={
              <>
                <Carousal />
                <Categories />
                <ProductList />
              </>
            } />
            <Route path="/categories" element={<Categories />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/about" element={<About />} />
            <Route path="/contactus" element={<ContactUs />} />
            <Route path="/signup" element={<Signup />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  )
}

export default App
