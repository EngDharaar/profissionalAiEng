"use client"

import { signOut } from "@/lib/auth-client"

const LogOut = () => {
  return (
    <div>
        <button 
        onClick={()=>signOut()}
        className="bg-rose-500 rounded-lg p-2 text-white hover:bg-rose-600"
        >logout</button>
    </div>
  )
}

export default LogOut