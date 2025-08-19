import React from 'react'
import { Link } from 'react-router-dom'

const TwitchCard = ({twitch}) => {
  const href = "/profile/" + twitch?.owner?.username
  return (
    <div className='flex mx-8 gap-3'>
      <div>
        <Link to={href}>
        <img src={twitch?.owner?.avatar} className='border-transparent rounded-lg w-15' alt="" />
        </Link>
      </div>
      <div className='flex flex-col gap-2'>
        <h1 className='text-gray-400 italic'>@{twitch?.owner?.username}</h1>
        <p>{twitch?.content}</p>
      </div>
    </div>
  )
}

export default TwitchCard
