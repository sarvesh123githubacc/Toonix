import { Send } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import CommentDropdown from './CommentDropdown'

const VideoCommentSection = ({ video }) => {
    const [commentIntput, setCommentInput] = useState("")
    const [currentComments, setCurrentComments] = useState([])
    const { video_id } = useParams()
    const [currentUser, setCurrentUser] = useState("")

    async function handleAddComment() {
        try {
            const res = await fetch("http://localhost:8000/api/v1/comments/" + video_id, {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    content: commentIntput
                })
            })
            const response = await res.json();
            const data = response.data;
            if (response.statusCode < 250) {
                setCommentInput("")
            }
        } catch (error) {
            console.log("Something went wrong while creating a comment", error)
        }
    }

    useEffect(() => {
        async function GetCurrentComments() {
            const res = await fetch("http://localhost:8000/api/v1/comments/" + video_id, {
                credentials: "include"
            })
            const response = await res.json();
            const data = response.data;
            const comments = data?.docs;
            setCurrentComments(comments);
        }
        GetCurrentComments();
    }, [currentComments])

    useEffect(() => {
        async function GetCurrentUser() {
            const result = await fetch("http://localhost:8000/api/v1/users/current-user", {
                credentials: "include"
            })
            const data = await result.json();
            const user = data?.data;
            setCurrentUser(user)
        }
        GetCurrentUser()
    }, [])

    return (
        <div className='py-2'>
            <p className='text-3xl px-1 mb-1'>Comments:</p>
            <div className='flex gap-2 px-1'>
                <img src={currentUser?.avatar} className='border-3 rounded-xl' width={"40px"} alt="profile-pic" />
                <div className='flex gap-0.5'>
                    <input type="text" name="" id="" className='border-3 rounded-sm border-gray-400 p-1.5 tracking-tighter' placeholder='write a comment..' value={commentIntput} onChange={(e) => setCommentInput(e.target.value)} />
                    <button onClick={handleAddComment} className='h-9 mt-1 hover:cursor-pointer'><Send /></button>
                </div>
            </div>
            <div className='flex flex-col gap-4 px-2 mt-6 '>
                {
                    currentComments.map((comment) => {
                        return (
                            <div key={comment?._id} className='flex'>
                                <div className='flex gap-2 items-start'>
                                    <div>
                                        <img className='border-transparent rounded-xl w-10 h-10' src={comment?.owner?.avatar} alt="" />
                                    </div>
                                    <div className='w-56'>
                                        <p className='italic text-gray-400 text-sm'>@{comment?.owner?.username}</p>
                                        <p className='tracking-tight overflow-y-auto'>{comment?.content}</p>
                                    </div>
                                </div>
                                {(comment?.owner?._id === currentUser?._id) &&
                                    <div className='mr-2 mt-1'>
                                        <CommentDropdown comment={comment} />
                                    </div>
                                }
                            </div>
                        )
                    })
                }
            </div>
        </div>
    )
}

export default VideoCommentSection
