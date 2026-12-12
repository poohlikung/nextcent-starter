import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import Header from './components/header'
import Clients from './components/Clients'
import Community from './components/Community'
import PixelGrade from './components/PixelGrade'
import Stats from './components/Stats'
import How from './components/How'
import Meet from './components/Meet'
import Article from './components/Article'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar/>
      <Header/>
      <Clients></Clients>
      <Community/>
      <PixelGrade/>
      <Stats/>
      <How/>
      <Meet/>
      <Article/>
    </>
  )
}

export default App
