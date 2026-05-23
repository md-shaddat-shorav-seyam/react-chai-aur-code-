import React, { useEffect, useRef, useState } from 'react'

function Props() {
  const [color,setColor]=useState("")
  const reff = useRef(null)
  let lis = ["#5d26f4","#f5503e","#fde73f","#8cff20","#ae2ef8","#54457F","#5eedc0","#f517f9"]
  useEffect(()=>{
    reff.current.style.backgroundColor =color
  },[color])
  // const colorChanger=(colll)=>{
  //     reff.current.style.backgroundColor =colll
  // }

  const colorGen =(num)=>{
   
  }
  return (
    <div ref={reff} className='h-screen w-screen '>

        <div className='flex flex-row justify-between items-center fixed bottom-7 w-screen  p-4 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[32px] shadow-[0_8px_32px_rgba(0,0,0,0.37)]'>
          {/* <span className='p-5 m-3 rounded-2xl bg-[#5d26f4] h-20 w-40 shadow-[0_8px_32px_rgba(0,0,0,0.37)]' onClick={()=>{setColor("#5d26f4")}} ></span>
          <span className='p-5 m-3 rounded-2xl bg-[#f5503e] h-20 w-40 shadow-[0_8px_32px_rgba(0,0,0,0.37)]' onClick={()=>{setColor("#f5503e")}} ></span>
          <span className='p-5 m-3 rounded-2xl bg-[#fde73f] h-20 w-40 shadow-[0_8px_32px_rgba(0,0,0,0.37)]' onClick={()=>{setColor("#fde73f")}} ></span>
          <span className='p-5 m-3 rounded-2xl bg-[#8cff20] h-20 w-40 shadow-[0_8px_32px_rgba(0,0,0,0.37)]' onClick={()=>{setColor("#8cff20")}} ></span>
          <span className='p-5 m-3 rounded-2xl bg-[#ae2ef8] h-20 w-40 shadow-[0_8px_32px_rgba(0,0,0,0.37)]' onClick={()=>{setColor("#ae2ef8")}} ></span>
          <span className='p-5 m-3 rounded-2xl bg-[#54457F] h-20 w-40 shadow-[0_8px_32px_rgba(0,0,0,0.37)]' onClick={()=>{setColor("#54457F")}} ></span>
          <span className='p-5 m-3 rounded-2xl bg-[#5eedc0] h-20 w-40 shadow-[0_8px_32px_rgba(0,0,0,0.37)]' onClick={()=>{setColor("#5eedc0")}} ></span>
          <span className='p-5 m-3 rounded-2xl bg-[#f517f9] h-20 w-40 shadow-[0_8px_32px_rgba(0,0,0,0.37)]' onClick={()=>{setColor("#f517f9")}} ></span> */}
           {/* {lis.map((e,ind)=>( <span className='p-5 m-3 rounded-2xl  h-20 w-40 shadow-[0_8px_32px_rgba(0,0,0,0.37)]' onClick={()=>{setColor(e)}} style={{backgroundColor:e}} ></span>))} */}
                       {lis.map((e,ind)=>( <span className={`p-5 m-3 rounded-2xl  bg-[${e}] h-20 w-40  shadow-[0_8px_32px_rgba(0,0,0,0.37)] `} onClick={(c)=>{setColor(e); console.log(c)}}  ></span>))}


        </div>

    </div>
  )
}

export default Props