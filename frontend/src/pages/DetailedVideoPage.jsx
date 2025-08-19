import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import VideoDetailUpperPart from '../components/VideoDetailUpperPart';
import ProfileAndSubscribeBtnBar from '../components/ProfileAndSubscribeBtnBar';
import VideoCommentSection from '../components/VideoCommentSection';
import Navbar from '../components/Navbar';

const DetailedVideoPage = () => {
    const { video_id } = useParams();
    const [video, setVideo] = useState(null);

    const minutesAgo = Math.floor((Date.now() - new Date(video?.createdAt)) / (1000 * 60))
    const hoursAgo = Math.floor((Date.now() - new Date(video?.createdAt)) / (1000 * 60 * 60))
    const daysAgo = Math.floor((Date.now() - new Date(video?.createdAt)) / (1000 * 60 * 60 * 24))

    useEffect(() => {
        async function getVideoById() {
            const res = await fetch("http://localhost:8000/api/v1/videos/" + video_id, {
                credentials: "include"
            })
            const response = await res.json();
            const video = response.data
            setVideo(video)
        }
        getVideoById();
    }, [video_id])
    return (
        <div>
            <Navbar/>
        <div className='flex gap-3'>
            <div className='w-[10vw] bg-black h-[100vh]'>

            </div>
            <div className='w-[88vw] bg-black h-[85vh] mt-24 border-black rounded-md mx-6 overflow-auto font-mono flex'>
                <div className='w-[65vw] h-[85vh] mx-4 my-2'>
                    <div className=''><VideoDetailUpperPart video={video} /></div>
                    <div className='my-4'><ProfileAndSubscribeBtnBar video={video} />
                    </div>
                    <div className='bg-[#272727] px-4 py-2 h-20 border-transparent rounded-lg mt-4'>
                        <div className='flex gap-8 text-sm tracking-wide'>
                            <span>{video?.views} views</span>
                            {minutesAgo <= 60 ?
                                <span>{minutesAgo} mins ago</span> :
                                minutesAgo > 60 && minutesAgo <= 2400 ?
                                <span>{hoursAgo} hours ago</span> :
                                <span>{daysAgo} days ago</span>
                            }
                        </div>
                        <p className='line-clamp-1 font-semibold'>{video?.description}</p>
                    </div>
                </div>

                <div className='w-[22vw]'>
                    <VideoCommentSection video={video}/>
                </div>
            </div>
        </div>
        </div>
    )
}

export default DetailedVideoPage
