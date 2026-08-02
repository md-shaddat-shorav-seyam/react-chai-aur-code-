import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Counter } from './components/01.counter/Counter'
import Props from './components/02props/Props'
import Passw from './components/03password-generator/Passw'
import CurrencyConverter from './components/currencyConverter/CurrencyConverter'
import Context from './components/05context-api/Context'
import Note from './components/note/Note'




function App() {
  const [count, setCount] = useState(0)

  return (
   <>
   
 {/* <div className='text-9xl'>hiiiiiiiii</div> */}

    {/* <Counter/> */}
    {/* <Props/> */}
      {/* <Passw/> */}
      {/* <CurrencyConverter/> */}
        {/* <Context/> */}
{/* <Note/>    */}
        
   </>
  )
}

export default App
