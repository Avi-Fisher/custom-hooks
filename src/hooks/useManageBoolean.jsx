import React, { useState } from 'react'

export default function useManageBoolean() {
  
    const [value,setValue] = useState(true)
  
    function toggle(){
        setValue(!value)
    }

    function setTrue(){
        setValue(true)
    }

    function setFalse(){
        setValue(false)
    }


  
    return { value, toggle, setTrue, setFalse }
}
