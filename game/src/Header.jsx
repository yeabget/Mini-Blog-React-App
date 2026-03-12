import React from 'react'
import { useState,useEffect } from 'react'
export default function Header() {
  const [second,setSecond]=useState(0);
  useEffect(()=>{
   const t= setInterval(()=>{setSecond(second+1)},1000);
    return(clearInterval(t));
  },[])
  return (
    <div className='header-box'>
    <h1>Second:{second}</h1>
    </div>
  )
}
