import { useState } from 'react'
import './App.css'
import useManageBoolean from './hooks/useManageBoolean'
import useCounter from './hooks/useCounter'
import useCounterWithStep from './hooks/useCounterWithStep'

function App() {
  // const {value,toggle,setFalse,setTrue} = useManageBoolean()
  // const { value, inc, dec, reset } = useCounter()
  // const { value, inc, dec, reset } = useCounterWithStep(5,2)

  return (
    <>
      {/* <h2>{String(value)}</h2>
      <button onClick={toggle}>Toggle</button>
      <button onClick={setFalse}>Set False</button>
      <button onClick={setTrue}>Set True</button> */}

        {/* <h2>{value}</h2>
        <button onClick={inc}>Add</button>
        <button onClick={dec}>Dec</button>
        <button onClick={reset}>Reset</button> */}
        
        {/* <h2>{value}</h2>
        <button onClick={inc}>Add</button>
        <button onClick={dec}>Dec</button>
        <button onClick={reset}>Reset</button> */}

    </>
  )
}

export default App
