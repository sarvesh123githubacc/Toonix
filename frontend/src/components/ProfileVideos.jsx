import { Spinner } from '@radix-ui/themes'
import React, { useEffect, useState } from 'react'

const ProfileVideos = ({ channelProfile }) => {
    const [channelVids, setChannelVids] = useState([])
    const [loading, setLoading] = useState(false)
    useEffect(() => {
        setLoading(true)
        async function getChannelVideos() {
            try {
                const res = await fetch("http://localhost:8000/api/v1/videos/allVideos", {
                    credentials: "include"
                })
                const response = await res.json();
                const vids = response.data?.docs || [];
                const videos = vids.filter((video) => {
                    return video?.owner?._id == channelProfile?._id
                })
                setChannelVids(videos)
            } catch (error) {
                console.log("Error", error.message)
            } finally {
                setLoading(false)
            }
        }
        getChannelVideos()
    }, [])
    return (
        <div>
            {
                loading ?
                    <div className=' '>
                        <Spinner size={"3"} />
                    </div> :
                    <div className='flex flex-col gap-6 my-4'>
                        {
                            channelVids.map((video) => {
                                return (
                                    <div key={video._id} className='flex gap-5'>
                                        <div>
                                            <img className='max-w-80 min-w-80 h-50 border-transparent rounded-lg hover:cursor-pointer' src={video?.thumbnail} alt="" />
                                        </div>
                                        <div>
                                            <div>
                                                <h1 className='font-semibold tracking-tight text-2xl'>{video?.title}</h1>
                                            </div>
                                            <div className='flex text-gray-400 gap-8'>
                                                <p>{video?.owner?.username}</p>
                                                <p>{video?.views} views</p>
                                                <p></p>
                                            </div>
                                            <div>
                                                <p className='line-clamp-2'>{video?.description}</p>
                                            </div>
                                        </div>
                                    </div>
                                )
                            })
                        }
                    </div>
            }
        </div>
    )
}

export default ProfileVideos
