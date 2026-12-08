import React from 'react'
import './Changecolor.css';
import { useState } from 'react';

function Changecolor() {
    const  [color,setColor]=useState("white");

    const red={
        backgroundColor:color
    }
  return (
    <div className='container'>
        <h1>Change color preview</h1>
        <div style={red}>
            <h2>{color}</h2>
            
        </div>
        <div>
            <button onClick={()=>setColor("red")} >Red</button>
            <button onClick={()=>setColor("blue")}>Blue</button>
            <button onClick={()=>setColor("green")}>Green</button>
        </div>
    </div>
  )
}

export default Changecolor