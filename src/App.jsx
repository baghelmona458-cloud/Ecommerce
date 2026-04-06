import { useState } from 'react'
import './App.css'
import Header from './component/Header'
import Mainbody from './component/Mainbody'
import Footer from './component/Footer'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './component/Login'
import Cart from './component/Cart'
import Account from'./component/Account'


function App() {

  return (
    <>
      <BrowserRouter>
        <Header/>
        <Routes>
          <Route path="/" element={<Mainbody />} />
          <Route path='/Login' element={<Login />} />
          <Route path='/Cart' element={<Cart />} />
          <Route path='/Account' element={<Account/>}/>
        </Routes>
        <Footer/>
      </BrowserRouter>
    </>
  )
}

export default App
