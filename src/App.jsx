import { useState } from 'react'
import Greeting from './components/Greating'
import GreetingF from './components/GreatingF'

function App() {
  const [count, setCount] = useState(0)

  return (
    <Greeting/>,
    <GreetingF/>
  )
}

export default App
