import { Button, DropdownMenu } from '@radix-ui/themes'
import { User2Icon } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const ProfileDropDown = () => {
    const navigate = useNavigate()
    const [user, setUser] = useState(null)
    async function handleLogout() {
        const res = await fetch("http://localhost:8000/api/v1/users/logout", {
            method: "POST",
            credentials: "include"
        })
        const response = await res.json();
        if (response?.statusCode < 250) {
            alert("Logged out")
            navigate("/")
        }
    }
    useEffect(() => {
            async function GetCurrentUser() {
                try {
                    const result = await fetch("http://localhost:8000/api/v1/users/current-user", {
                        credentials: "include"
                    })
                    const data = await result.json();
                    const user = data?.data;
                    setUser(user)
                } catch (error) {
                    console.log("error", error.message)
                }
            }
            GetCurrentUser()
        }, [])

    const href = "/profile/" + user?.username
    return (
        <div>
            <DropdownMenu.Root>
                <DropdownMenu.Trigger>
                    <Button variant="soft" color="blue" className='border rounded-2xl'>
                        <User2Icon />
                    </Button>
                </DropdownMenu.Trigger>
                <DropdownMenu.Content>
                    <DropdownMenu.Item><Link to={href}>View Profile</Link></DropdownMenu.Item>
                    <DropdownMenu.Separator />
                    <DropdownMenu.Item onClick={handleLogout} color="red">
                        Logout
                    </DropdownMenu.Item>
                </DropdownMenu.Content>
            </DropdownMenu.Root>
        </div>
    )
}

export default ProfileDropDown
