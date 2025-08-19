import React from 'react'
import { TvMinimalPlay, Twitter } from 'lucide-react';

const SideBar = ({ mainContent, setMainContent }) => {
  return (
    <div className='flex flex-col gap-2 mt-44 mx-2'>
      <button
        onClick={() => setMainContent("videos")}
        className={`flex gap-2 py-1 items-center px-2 justify-start w-full border-transparent rounded-sm
          ${mainContent === "videos" ? "bg-cyan-700 text-white" : "hover:bg-cyan-700 hover:cursor-pointer"}`}
      >
        <TvMinimalPlay size={20}/>
        <p>Home</p>
      </button>

      <button
        onClick={() => setMainContent("twitches")}
        className={`flex gap-2 py-1 items-center px-2 justify-start w-full border-transparent rounded-sm
          ${mainContent === "twitches" ? "bg-cyan-700 text-white" : "hover:bg-cyan-700 hover:cursor-pointer"}`}
      >
        <Twitter size={20}/>
        <p>Twitches</p>
      </button>
    </div>
  )
}

export default SideBar
