import React, { useState } from 'react'
import { Link, Route, useNavigate } from 'react-router-dom'
import SignupUser from './SignupUser'
import LoginUser from './LoginUser'
import logo from '../assets/logo.png'
import { SearchIcon } from 'lucide-react'
import ProfileDropDown from './ProfileDropDown'
import CreateDropDownMenu from './CreateDropDownMenu'
import PublishVideo from '../pages/PublishVideo'

const Navbar = ({search, setSearch}) => {
  const navigate = useNavigate()
  function handleSearchBtn(){
    const url = "/home?q=" + search
    navigate(url)
  }
  return (
    <div className='fixed right-0 left-0 top-0 max-h-[12vh] flex p-5 justify-between'>
      <div className="logo">
        <Link to={"/home"}>
          <img src={logo} alt="" className='max-h-[20vh] fixed -left-7' />
        </Link>
      </div>
      <div className='flex'>
        <input type="text" value={search} onChange={(e)=>setSearch(e.target.value)} placeholder='Search...' className='bg-black w-lg text-white px-6 py-1 h-10 border border-black rounded-l-md' />
        <button className='text-white flex items-center gap-1 font-medium bg-black px-3 border rounded-r-md border-l-gray-800 border-black' onClick={handleSearchBtn}><SearchIcon size={"16"} />Search</button>
      </div>
      <div className='flex gap-8'>
        <div>
          <PublishVideo/>
        </div>
        <ProfileDropDown/>
      </div>
    </div>
  )
}

export default Navbar
