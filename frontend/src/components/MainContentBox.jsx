import React, { useState } from 'react'
import SideBar from './SideBar'
import HomeVideos from './HomeVideos'
import HomeTwitches from './HomeTwitches'
import UserProfile from './UserProfile'

const MainContentBox = ({mainContent, setMainContent}) => {
  
  return (
    <div className='flex gap-3'>
    <div className='w-[10vw] bg-black h-[100vh]'>
        <SideBar setMainContent={setMainContent} mainContent={mainContent}/>
      </div>
      <div className='w-[86vw] bg-black h-[85vh] mt-24 border-black rounded-md mx-4 overflow-auto'> 
        {mainContent == "videos"?
         <div className='flex flex-wrap justify-center gap-3 my-4'>
          <HomeVideos/>
          </div> :
          mainContent =="twitches" ?
          <div>
            <HomeTwitches/>
          </div> :
          mainContent == "profile" ?
          <div>
            <UserProfile/>
          </div> :
          null
        }
        </div>
        </div>
  )
}

export default MainContentBox
