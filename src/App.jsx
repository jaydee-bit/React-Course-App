import { useState } from 'react';
import './App.css'
import { Link, Route, Routes } from 'react-router-dom';

function HomePage(){
  return(
    <h1>Home Page</h1>
  )
}

function AboutPage(){
  return(
    <h1>About Page</h1>
  )
}

function ContactPage(){
  return(
    <h1>Contact Page</h1>
  )
}

function App(){
  return (
    <div>
      <nav style={{ display: "flex", gap: "1rem", marginBottom: "1rem" }}>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage/>}/>
        <Route path="*" element={<h1>404 Not Found</h1>} />
      </Routes>
      <div>Footer</div>
    </div>
  );
}


//COMPONENT = function that returns JSX

export default App;
