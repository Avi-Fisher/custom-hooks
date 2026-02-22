import React, { useState } from 'react'

export default function useCounterWithStep(initial, step) {
    const [value ,setValue] = useState(initial)
    const [steps ,setSteps] = useState(step)
  
    function inc(){
        setValue(value + steps)
    }
    
    function dec(){
        setValue(value - steps)
    }
    
    function reset(){
        setValue(initial)
    }
  
  
    return {value, inc, dec, reset}
}
