import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import reactLogo1 from './assets/reactLogo1.png'
import webDev from './assets/webDev.png'
import Button from './components/Button'
import Image from './components/Image'
import './App.css'

function App() {
  return (
    <div className="container">
      <Button text='Sono un button' />

      <Image src={reactLogo1} description='Il logo di React' />
      <Image src={webDev} description='Uno sviluppatore al lavoro' />

      <Button text='Sono un nuovo button, sto altrove' />
    </div>
  )
}

export default App
