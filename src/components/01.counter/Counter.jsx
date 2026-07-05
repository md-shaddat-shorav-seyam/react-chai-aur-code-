import { useState } from "react"


export function Counter (){
    const[count,setCount] = useState(0)
return (<>
<div className="h-screen w-screen flex flex-col justify-center items-center ">

        <h1 className="text-6xl">{count}</h1>
        <div>
            <button className="p-5 m-3 bg-amber-400 hover:bg-amber-700 rounded-4xl" onClick={()=>{setCount((c)=>c-1)}}>decrement</button>
            <button className="p-5 m-3 bg-amber-400 hover:bg-amber-700 rounded-4xl" onClick={()=>{setCount(0)}}>reset</button>
            <button className="p-5 m-3 bg-amber-400 hover:bg-amber-700 rounded-4xl" onClick={()=>{setCount((c)=>c+1)}}>increment</button>
            
        </div>

</div>
</>)
}



