import React, { useEffect } from 'react'
import { useState } from 'react';

function EffectDemo() {
    const[count,setCount]=useState(0);

    useEffect(()=>{
        document.title=`count:${count}`;

    },[count])

    function Decrease(){
        if(count>0){
            setCount(count-1);
        }
    }
  return (
    <div>
        <h1>count:{count}</h1>
        <button onClick={()=>setCount(count+1)}>Increase</button>
        <button onClick={Decrease}>Decrease</button>
    </div>
  )
}

export default EffectDemo