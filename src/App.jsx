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
    </>
  )
}

export default App
