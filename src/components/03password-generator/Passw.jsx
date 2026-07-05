import React, { useEffect, useState,useCallback, useRef } from 'react'

function Passw() {

  const [password,setPassword]=useState("")
  const [len,setLen] = useState(6)
  const [numberAllowed,setNumberallawed]=useState(true)
  const [charAllowed,setCharAllowed] =useState(true)
  const passwordRef = useRef(null)
    const passwordGenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if (numberAllowed) str += "0123456789"
    if (charAllowed) str += "!@#$%^&*-_+=[]{}~`"

    for (let i = 1; i <= len; i++) {
      let char = Math.floor(Math.random() * str.length)
      pass += str.charAt(char)
      
    }

    setPassword(pass)


  }, [len, numberAllowed, charAllowed, setPassword])

  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0, 999);
    window.navigator.clipboard.writeText(password)
  }, [password])


  useEffect(()=>{passwordGenerator()},[len, numberAllowed, charAllowed])
  return (
    <div className='h-screen w-screen flex flex-col justify-center items-center '>
          <div className='flex flex-row '>
            <input type="text" name="" id="" value={password} ref={passwordRef} onChange={(e)=>{setPassword(e.target.value)}} className='border-amber-500 border-2 rounded-2xl p-3'/>
            <button type="button" className='p-4 hover:bg-green-400 m-2 rounded-2xl' onClick={()=>{copyPasswordToClipboard()}}>copy</button>
          </div>
          <div className='flex flex-row justify-between gap-5'>
            <label className='flex flex-row justify-center gap-2' htmlFor="len">{len}
            <input type="range" name="" id="len" min={6} max={100} defaultValue={6}  onChange={(e)=>{setLen(e.target.value)}} />

            </label>
            <label className='flex flex-row justify-center gap-2'  htmlFor="num">number

            <input type="checkbox" name="" id="num" checked={numberAllowed} onChange={()=>{setNumberallawed((t)=>!t)}} />
            </label>
            <label className='flex flex-row justify-center gap-2'  htmlFor="symbol">
              symbol
              <input type="checkbox" name="" id="symbol" checked={charAllowed} onChange={()=>{setCharAllowed((t)=>!t)}}/>
            </label>
          </div>
    </div>
  )
}

export default Passw