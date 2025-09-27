import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Orb from './Background/Back'
import Nav from './Navbar/Nav'
import Hero from './Hero/Hero'
import About from './About/About'
import Education from './Education/Education'
import Skill from './Skill/Skill'
import Project from './Project/Project'
import Certificates from './Certificates/Certificates'
import Contact from './Contact/Contact'

function App() {

  return (
    <>
    <Orb/>
    <Nav/>
    <Hero/>
    <About/>
    <Education/>
    <Skill/>
    <Project/>
    <Certificates/>
    <Contact/>
    
    </>
  )
}

export default App
