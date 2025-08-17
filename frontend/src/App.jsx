import React from 'react'
import Home from './Home/Home'
import { Route, Routes } from "react-router-dom"
import Courses from './Courses/Courses';
import Signup from './components/Signup';
import Login from './components/Login';
import Contanct from './components/Contanct';
import About from './components/About';

function App() {
  return (
  <>
  {/* <Home />
   <Course />*/}
   
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/course" element={<Courses />} />
     <Route path="/Signup" element={<Signup />} />
     <Route path="/Login" element={<Login />} />
    <Route path="/Contanct" element={<Contanct />} />
    <Route path="/about" element={<About />} />



  </Routes>
  </>
  );
}

export default App
