import React from 'react'
import LikeVideoBtn from './LikeVideoBtn'

const VideoDetailUpperPart = ({ video }) => {

    return (
        <div>
            <video className='border-transparent rounded-xl' src={video?.videoFile} controls></video>
            <div className='flex justify-between'>
            <h1 className='font-bold text-3xl tracking-tighter'>{video?.title}</h1>
            <div><LikeVideoBtn video={video}/></div>
            </div>
        </div>
    )
}

export default VideoDetailUpperPart
