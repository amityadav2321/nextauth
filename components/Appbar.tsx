"use client"
import React from 'react'
import { useRouter } from 'next/navigation'
import { signIn, signOut} from "next-auth/react"
const Appbar = () => {
    const router= useRouter();
  return (
    <div>
        <button onClick={()=>{
            signIn();
        }}>SignIn</button>
        <button onClick={()=>{
            signOut();
        }}>Signout</button>
    </div>
  )
}

export default Appbar