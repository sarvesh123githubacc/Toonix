import React from 'react'
import { Link } from 'react-router-dom'

const VideoCard = ({ video }) => {
  const video_id = video?._id
  const channel_id = video?.owner?._id

  const minutesAgo = Math.floor((Date.now() - new Date(video?.createdAt)) / (1000 * 60))
  const hoursAgo = Math.floor((Date.now() - new Date(video?.createdAt)) / (1000 * 60 * 60))
  const daysAgo = Math.floor((Date.now() - new Date(video?.createdAt)) / (1000 * 60 * 60 * 24))

  const href = `/${channel_id}/video/${video_id}`
  const href2 = "/profile/" + video?.owner?.username
  return (
    <div className='flex flex-col gap-2 transform hover:scale-105 hover:cursor-pointer transition duration-300'>
      <div className='relative inline-block'>
        <Link to={href}>
        <img className='max-w-70 min-w-70 max-h-48 min-h-48 border-transparent rounded-lg' src={video?.thumbnail} alt="" />
        </Link>
        <p className="absolute bottom-1 right-1 bg-black opacity-80 px-1.5 py-0.5 border-transparent rounded-md">{video?.duration}</p>
      </div>
      <div className='flex gap-3'>
        <div>
          <Link to={href2}>
          <img className='border-transparent rounded-lg size-10' src={video?.owner?.avatar} alt="" />
          </Link>
        </div>
        <div className='w-54'>
          <p className='text-[17px] font-semibold truncate'>{video?.title}</p>
          <p className='text-[13px] font-medium'>@{video?.owner?.username}</p>
          <div className='text-sm flex gap-8 text-gray-400 mt-2'>
            <span>{video?.views} views</span>
            <span>•</span>
            { minutesAgo <= 60 ?
            <span>{minutesAgo} mins ago</span> :
            minutesAgo >60 && minutesAgo <=2400 ?
            <span>{hoursAgo} hours ago</span> :
            <span>{daysAgo} days ago</span>
            }
          </div>
        </div>

      </div>
    </div>
  )
}

export default VideoCard
