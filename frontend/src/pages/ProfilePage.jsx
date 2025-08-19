import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import MainContentBox from '../components/MainContentBox'
import SideBar from '../components/SideBar'
import { CheckIcon } from 'lucide-react'
import { Tabs, Text, Box } from '@radix-ui/themes'
import ProfileVideos from '../components/ProfileVideos'
import ProfileTwitches from '../components/ProfileTwitches'

const ProfilePage = () => {
    const { username } = useParams()
    const [subscribed, setSubscribed] = useState(false)
    const [channelProfile, setChannelProfile] = useState(null)
    const [subscribers, setSubscribers] = useState([])
    const [currentUserId, setCurrentUserId] = useState(null);

    useEffect(() => {
        async function userChannelProfile() {
            try {
                const res = await fetch("http://localhost:8000/api/v1/users/c/" + username, {
                    credentials: "include"
                })
                const response = await res.json();
                const userProfile = response?.data;
                if (response?.statusCode < 250) {
                    setChannelProfile(userProfile)
                }
            } catch (error) {
                console.log("Error while fetching user profile", error.message)
            }
        }
        userChannelProfile()
    }, [username])

    useEffect(() => {
        if (channelProfile?._id) {
            getInitialSubscriptionStatus()
        }
    }, [channelProfile])

    async function getInitialSubscriptionStatus() {
        const res = await fetch("http://localhost:8000/api/v1/subscriptions/c/" + channelProfile?._id, {
            method: "GET",
            credentials: "include"
        })
        const response = await res.json();
        const allSubs = response.data
        setSubscribers(allSubs)

        const result = await fetch("http://localhost:8000/api/v1/users/current-user", {
            credentials: "include"
        })
        const data = await result.json();
        const user = data?.data;
        const current_user_id = user?._id
        setCurrentUserId(current_user_id)

        const isSubscribed = allSubs.some((item) => {
            return item.subscriber._id === current_user_id
        })
        setSubscribed(isSubscribed);
    }

    async function toggleSubscription() {
        const res = await fetch("http://localhost:8000/api/v1/subscriptions/c/" + channelProfile?._id, {
            method: "POST",
            credentials: "include"
        })
        const response = await res.json();
        if (response.statusCode > 250) {
            alert("Issue in toggle Subscription")
        }
        setSubscribed(prev => !prev)
    }
    return (
        <div className='flex flex-col font-mono'>
            <Navbar />
            <div>
                <div className='flex gap-3'>
                    <div className='w-[10vw] bg-black h-[100vh]'>

                    </div>
                    <div className='w-[86vw] bg-black h-[85vh] mt-24 border-black rounded-md mx-4 overflow-auto px-5'>
                        <div>
                            <img src={channelProfile?.coverImage} alt="" className='w-6xl h-48 my-4 border-black rounded-2xl' />
                        </div>
                        <div className='flex gap-8'>
                            <div>
                                <img className='border-black rounded-full mt-10' width={170} src={channelProfile?.avatar} alt="" />
                            </div>
                            <div className='mt-12'>
                                <h1 className='text-5xl tracking-tight font-bold'>{channelProfile?.fullName}</h1>
                                <div className='flex gap-4 text-gray-400 tracking-tighter'>
                                    <p className=' italic'>@{channelProfile?.username}</p>
                                    <span>•</span>
                                    <p>{channelProfile?.subscribersCount} subscribers</p>
                                </div>
                                <p className='mt-5'><span className='font-semibold text-lg'>Email: </span><span className='text-gray-400'>{channelProfile?.email}</span></p>
                                {channelProfile?._id != currentUserId &&
                                <div className='mt-4'>
                                    {!subscribed ?
                                        <button onClick={toggleSubscription} className='text-black bg-white px-3 py-1 border-black rounded-3xl text-md font-medium'>Subscribe</button>
                                        :
                                        <button className='flex' onClick={toggleSubscription} ><CheckIcon size={"20"} className='mt-0.5' /><p className=' bg-clip-text text-white'>Subscribed</p></button>
                                    }
                                </div>
                                }
                            </div>
                        </div>
                        <div className='mt-8'>
                            <Tabs.Root defaultValue="videos">
                                <Tabs.List>
                                    <Tabs.Trigger value="videos">Videos</Tabs.Trigger>
                                    <Tabs.Trigger value="twitches">Twitches</Tabs.Trigger>
                                </Tabs.List>

                                <Box pt="3">
                                    <Tabs.Content value="videos">
                                        <ProfileVideos channelProfile={channelProfile}/>
                                    </Tabs.Content>

                                    <Tabs.Content value="twitches">
                                        <ProfileTwitches channelProfile={channelProfile}/>
                                    </Tabs.Content>
                                </Box>
                            </Tabs.Root>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProfilePage
