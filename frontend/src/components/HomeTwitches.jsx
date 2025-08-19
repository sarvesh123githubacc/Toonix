import React from 'react'
import { useState, useEffect } from 'react';
import TwitchCard from './TwitchCard';
import { Spinner } from '@radix-ui/themes';

const HomeTwitches = () => {
    const [twitches, setTwitches] = useState([]);
    const [loading, setLoading] = useState(false)
  useEffect(()=>{
    setLoading(true)
      const fetchVideos = async ()=>{
        try {
       const res = await fetch("http://localhost:8000/api/v1/tweets", {
        credentials: "include"
       })
       const response = await res.json();
       const Incomingtwitches = response.data
       setTwitches(Incomingtwitches)
    } catch (error) {
      console.log("Error fetching twitches", error.message)
    } finally{
      setLoading(false)
    }
  }
     fetchVideos()
  }, [])

  return (
    <div>
      {
        loading ?
        <div className='flex justify-center items-center h-[80vh] '>
          <Spinner size={"3"}/>
        </div> :
      <div className='py-8 flex flex-col gap-6'>
      {
        twitches.map((twitch)=>{
            return(
                <div key={twitch?._id}>
                    <TwitchCard twitch={twitch}/>
                </div>
            )
        })
      }
      </div>
      }
    </div>
  )
}

export default HomeTwitches
