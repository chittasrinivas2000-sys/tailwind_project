
import React, { useState, useEffect } from "react"
import LandingPage from './TailBlocks/pages/LandingPage'

const App = () => {
  const [theme,setTheme]=useState('light')
  useEffect(()=>{
    if (theme==='dark'){
      document.documentElement.classList.add("dark");
    }else{
      document.documentElement.classList.remove("dark")
    }
  },[theme])
  const handleThemeChange=()=>{
    setTheme(theme==='light'?'dark':'light')
  }
  return (
    <div  className="bg-BgColor text-TextColor min-h-screen transition-colors duration-300">
      <LandingPage change={handleThemeChange}/>
    </div>
  )
}

export default App
