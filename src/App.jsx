import { useState } from 'react'
import Navbar from './components/navbar'
import SearchForm from './components/SearchForm'
import Footer from './components/Footer'
import './App.css'

function App() {
  return <div>
    <Navbar/>
    <SearchForm/>
    <Footer></Footer>
  </div>
}

export default App
