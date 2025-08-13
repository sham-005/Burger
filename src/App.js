import React from 'react'
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'
import Home from './pages/Home/Home'
import About from './pages/Home/About'
import OurMenu from './pages/Home/OurMenu'
import Shop from './pages/Home/Shop'
import Blog from './pages/Home/Blog'
import Contact from './pages/Home/Contact'
import Section2 from './pages/Home/Section2'
import Section3 from './pages/Home/Section3'
import Section4 from './pages/Home/Section4'
import Section5 from './pages/Home/Section5'
import Section6 from './pages/Home/Section6'
import Footer from './components/Layouts/Footer'

function App() {
  return (
   <Router>
      <Routes>
        <Route path="/" element={<Home />}/>
       <Route path='/about' element={<Section2 />}></Route>
       <Route path='/menu' element={<Section3 />}></Route>
       <Route path='/shop' element={<Section4 />}></Route>
       <Route path='/blog' element={<Section5 />}></Route>
       <Route path='/contact' element={<Footer />}></Route>
      </Routes>

   </Router>
  )
}

export default App