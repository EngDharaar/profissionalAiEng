"use client"
import React, { useState } from 'react'

const page = () => {
  const [prompt,setPrompt]=useState('')
  const [responce,setResponce]=useState('')
  const [sloading,setSloading]=useState(false)
  const generateText=async()=>{
    setSloading(true)
    try {
      const response =await fetch('/api/generate',{
         method:"POST",
         headers:{
          'Content-Type':"application/json"
         },
         body:JSON.stringify({prompt})

      })
      const data=await response.json()
      setResponce(data.text)
    } catch (error) {
      console.log("error generaing text",error)
     setResponce("error generaing text .please try again")
    }finally{
      setSloading(false)
    }
  }
  return (
    <div className='max-w-2xl mx-auto p-8'>
    <h1 className='text-3xl font-bold mb-2'>Basic Text Generation</h1>
    <p className='text-gray-600 mb-8'> Notice how you wait for the complete response</p>
    <div className='bg-white rounded-lg border p-6 space-y-6'>
     <label className=' text-sm font-medium mb-2 block'>Enter your Prompt</label>
     <textarea name="" id=""
     className='w-full p-3 border rounded-lg'
     rows={4}
     placeholder='e.g., Explain quantum computing in simple terms...'
     value={prompt}
     onChange={(e)=>setPrompt(e.target.value)}
     >
     

     </textarea>
      <button 
      onClick={generateText}
         disabled={sloading || !prompt.trim()}
      className='w-full py-2 px-3 bg-rose-500 text-white rounded-lg hover:bg-rose-600 disabled:opacity-50'
      >{sloading ? "Generating....":"Generate Text"} </button>
    </div>  
    {responce && (
      <div className='mt-6'>
      <label htmlFor="">AI Response</label>
      <p className='px-3 py-4 bg-gray-50 border border-gray-500  rounded-lg '>
        {responce}
      </p>
      </div>
    )}
    <div className='bg-yellow-50 p-4 border border-yellow-200 rounded-b-lg mt-4  '>
      <h1 className='text-yellow-800 text-sm font-medium'>Try these prompts:</h1>
      <ul className='text-yellow-800'>
          <li>• "Explain artificial intelligence in 3 sentences"</li>
          <li>• "Write a haiku about programming"</li>
          <li>• "List 5 benefits of renewable energy"</li>
      </ul>
    </div>
    </div>
  )
}

export default page