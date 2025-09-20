import { useContext, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import LandingPage from './Pages/LandingPage'
import { AppDataContext } from './Context/AppContext'
import Animation from './Components/Animation'

function App() {
  const [count, setCount] = useState(0)

  const {data} = useContext(AppDataContext)
  
  return (
    <>
    
      <LandingPage />
      <Animation/>

    </>
  )
}

export default App
