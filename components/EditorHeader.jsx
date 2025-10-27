"use client"
import Image from 'next/image'
import React from 'react'
import { Button } from './ui/button'
import { Code, Monitor, Smartphone } from 'lucide-react'
import { useScreenStore } from '@/store/ZStore'

const EditorHeader = ({setViewHTMLCode}) => {
  const { screenSize, setScreenSize } = useScreenStore();
  return (
    <div className='p-4 shadow-sm flex justify-between items-center'>
      <Image
        alt='header'
        src={"/vercel.svg"}
        width={50}
        height={50}
        className='bg-black p-2'
      />
      <div className='flex gap-3 self-center'>
        <Button variant={screenSize == "desktop" ? "outline" : "ghost"} onClick={() => setScreenSize("desktop")}>
          <Monitor />
        </Button>
        <Button variant={screenSize == "mobile" ? "outline" : "ghost"} onClick={() => setScreenSize("mobile")}>
          <Smartphone />
        </Button>
      </div>
      <div className='flex gap-3'>
        <Button
          variant={"ghost"}
          className={"hover:text-primary"}
          onClick={()=>setViewHTMLCode((prev)=>!prev)}
        >
          <Code />
        </Button>
        <Button>
          Send test Email
        </Button>
        <Button
          variant={"outline"}
        >
          Save Template
        </Button>
      </div>
    </div>
  )
}

export default EditorHeader