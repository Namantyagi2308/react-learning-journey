import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  let [counter,setCounter] = useState(10);
const addValue = () => {
  setCounter(counter + 1);
}
const subValue = () => {
  if(counter > 0)
  {
    setCounter(counter - 1);
  }
}
const resetValue = () => {
  setCounter(15);
}
  return (
    <>
      <h1>Counter App</h1>
      <p>Count: {counter}</p>
      <button onClick={addValue}>Add</button>
      <button onClick={subValue}>Subtract</button>
      <button onClick={resetValue}>Reset</button>
     
    </>
  )
}

export default App
