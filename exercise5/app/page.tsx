'use client'
import { useChat } from "@ai-sdk/react";
import { useState } from "react";
import { json } from "stream/consumers";

export default function Home() {
  const [input,setInput]=useState('')
  const {messages,sendMessage}=useChat()
    console.log("message",messages)

  return (
 <div className="flex flex-col h-screen">
  {/* headers */}
  <div className="text-center py-6 border-b">
  <h1 className="text-3xl font-bold mb-2">AI SDK VS Chat</h1>
  <p className="text-gray-600">streaming chat example</p>
  </div>
  {/* messages */}
  <div className=" p-6">
 <div className="max-w-4xl mx-auto space-y-4 p-6">
  {messages.map(message =>(
    <div key={message.id} className={`flex ${message.role==="user" ?"justify-end":"justify-start"}`}> 
    <div className={`max-w-md px-4 py-3 rounded-lg
       ${message.role ==="user"? "bg-rose-500 text-white":
        "bg-gray-100 text-gray-900"
       }`}
       >
   {message.parts.map((part,i)=>{
    switch(part.type){
      case "text":
        return <div key={i}>{part.text}</div>
        case "tool-weather":
                  // return <div key={i}>temperature in {part.output.location} is {part.output.temperature}f</div>
                  <div>{JSON.stringify(part.output)}</div>
                  case "tool-converFahrenheitToCelsius":
                                      <div key={`${message.id}-${i}`}>{JSON.stringify(part.output)}</div>


    }
   })}
    </div>

    </div>
  ))}
 </div>
  </div>
  {/* fixed input and buttom */}
  <div className="border-t p-4 bg-white">
   <form action=""
   onSubmit={(e)=>{
     e.preventDefault()
     sendMessage({text:input})
     setInput('')
   }}
   className="max-w-4xl mx-auto"
   >
     <div className="flex space-x-2">
      <input type="text" 
      value={input}
      className="flex-1 border  rounded-lg px-3 py-2"
      placeholder="say something...."
      onChange={(e)=>setInput(e.target.value)}
      
      />
      <button 
      className="py-3 px-4 bg-rose-500 text-white rounded-lg hover:bg-rose-600"
      >send</button>
     </div>
   </form>
  </div>
 </div>
  );
}
