import { CheckIcon } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

const ProfileAndSubscribeBtnBar = ({ video }) => {
    const { channel_id } = useParams()
    const [subscribed, setSubscribed] = useState(false)
    const [subscribers, setSubscribers] = useState([])

    useEffect(() => {
        getInitialSubscriptionStatus()
    }, [channel_id])


    async function getInitialSubscriptionStatus() {
        const res = await fetch("http://localhost:8000/api/v1/subscriptions/c/" + channel_id, {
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

        const isSubscribed = allSubs.some((item) => {
            return item.subscriber._id === current_user_id
        })
        setSubscribed(isSubscribed);
    }

    async function toggleSubscription() {
        const res = await fetch("http://localhost:8000/api/v1/subscriptions/c/" + channel_id, {
            method: "POST",
            credentials: "include"
        })
        const response = await res.json();
        if (response.statusCode > 250) {
            alert("Issue in toggle Subscription")
        }
        setSubscribed(prev => !prev)
    }
    const href = "/profile/" + video?.owner?.username;
    return (
        <div className='flex justify-between'>
            <div className='flex gap-3'>
                <div>
                    <Link to={href}>
                    <img src={video?.owner?.avatar} className='border-transparent rounded-xl' width={"40px"} alt="" />
                    </Link>
                </div>
                <div className=''>
                    <h1 className='text-white tracking-tight font-semibold'>{video?.owner?.username}</h1>
                    <p className='tracking-tighter text-[14px]'>{subscribers?.length} subscribers</p>
                </div>
            </div>
            <div>
                {!subscribed ?
                    <button onClick={toggleSubscription} className='text-white bg-gradient-to-br from-teal-700 to-[#5F78EA] px-2 py-1 border-black rounded-md text-md font-medium'>Subscribe</button>
                    :
                    <button className='flex' onClick={toggleSubscription} ><CheckIcon size={"20"} className='mt-0.5' /><p className='bg-gradient-to-br from-teal-700 to-[#5F78EA] bg-clip-text text-transparent'>Subscribed</p></button>
                }
            </div>
        </div>
    )
}

export default ProfileAndSubscribeBtnBar
