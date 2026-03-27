'use client'
import  {useEffect, useState}  from "react";
import { nanoid } from "nanoid";

const RANDOM_NAMES = [
'shyam','jhon','jason','peter','Flame','Michel','Derek'
];

const STORAGE_KEY="chat_username";

const generateUsername = ()=>{
  const WORD = RANDOM_NAMES[Math.floor(Math.random()* RANDOM_NAMES.length)]
  return `anonymous-${WORD}-${nanoid(4)}`
}
export default function Home() {
  const [userName,setUserName]= useState('')
  useEffect(()=>{
    const main = ()=>{
      const stored = localStorage.getItem(STORAGE_KEY)

      if(stored){
        setUserName(stored)
        return
      }

      else{
      const Generated = generateUsername()
      localStorage.setItem(STORAGE_KEY,Generated)
      setUserName(Generated)
      }
    }
    main()
  },[])
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-bold tracking-tight text-green-500">
            {">"}Private Chat
          </h1>
          <p className="text-zinc-500">A private, self-destructing chat room.</p>
        </div>
        <div className="border border-zinc-800 bg-zinc-900/50 p-6 backdrop-blur-md">
            <div className="space-y-5">
              <div className="space-y-2">
                <label className="flex items-center text-zinc-500">Your Identity</label>
                <div className="flex items-center gap-3">
                  <div className="flex-1 bg-zinc-950 border border-zinc-800 p-3 text-md text-zinc-400 font-mono">
                    {userName}
                  </div>
                </div>
              </div>
              <button className="w-full bg-zinc-100 text-black p-3 text-md font-bold hover:bg-red-500 hover:text-zinc-200 transition-colors mt-2 cursor-pointer disabled:opacity-50">
                CREATE SECURE ROOM
              </button>
            </div>
        </div>
      </div>
    </main>
  );
}
