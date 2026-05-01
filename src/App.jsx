import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
// import './App.css'
import CardProject from './compenents/CardProject'
import Skills from './compenents/Skills'
import CardProjectLogo from './compenents/CardProjectLogo'
import CardAnimate from './compenents/CardAnimate'
import Me from './compenents/Me'
import Post from './compenents/Post'
import Menu from './compenents/Menu'
import Contact from './compenents/Contact'
import Loader from './compenents/Loader'
import BentoGrid from './compenents/BentoGrid'
import Hero from './compenents/Hero'
import CardCircle from './compenents/CardCircle'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Menu></Menu>
    <Loader></Loader>
    <Hero></Hero>
      <div className="flex flex-wrap gap-5">
        <Me></Me>
        <BentoGrid></BentoGrid>
        <CardProject></CardProject>
        <Post></Post>
        <Skills></Skills>
        <CardCircle></CardCircle>
        <CardProjectLogo></CardProjectLogo>
        <CardAnimate></CardAnimate>
        <Contact></Contact>
      </div>
      
    </>
  )
}

export default App
