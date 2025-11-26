import React from 'react'
import Navbar from '../Components/Navbar'
import Hero from '../Components/Hero'
import Shop from './Shop'
import { useNavigate } from 'react-router-dom'
import CategorySection from '../Components/Category'
import ContactUs from './Contact'
import Footer from '../Components/Footer'

const Home = () => {
  const navigate = useNavigate();
  return (
    <div>
      <Hero />
      {/* <Shop /> */}
       <CategorySection navigate={navigate} />
       <ContactUs />
       <Footer />
    </div>
  )
}

export default Home
