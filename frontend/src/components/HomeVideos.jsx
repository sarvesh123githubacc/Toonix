import React from 'react'
import { useState, useEffect } from 'react';
import VideoCard from './VideoCard';
import { Spinner } from '@radix-ui/themes';
import { useSearchParams } from 'react-router-dom';

const HomeVideos = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(false)
  const [searchParams] = useSearchParams()
  const query = searchParams.get("q")?.toLowerCase() || ""

  useEffect(() => {
    setLoading(true)
    const fetchVideos = async () => {
      try {
        const res = await fetch("http://localhost:8000/api/v1/videos/allVideos?page=1&limit=10", {
          credentials: "include"
        })
        const response = await res.json();
        const vids = response.data?.docs || [];

        const filteredVideos = vids.filter((video) =>
          video?.title?.toLowerCase().includes(query)
        );
        setVideos(filteredVideos);
      } catch (error) {
        console.log(error.message)
      } finally {
        setLoading(false)
      }
    }
    fetchVideos()
  }, [query])
  if (!videos) {
    setLoading(true)
  }
  return (
    <div>
      {
        loading ?
          <div className='flex justify-center items-center h-[80vh] '>
            <Spinner size={"3"} />
          </div> :
          <div className='flex flex-wrap justify-center gap-3 my-4'>
            {videos.map((video) => <VideoCard key={video._id} video={video} />)}
          </div>
      }
    </div>
  )
}

export default HomeVideos
