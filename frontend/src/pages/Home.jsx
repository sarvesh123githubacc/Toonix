import React, { useState } from 'react'
import Navbar from '../components/Navbar';
import MainContentBox from '../components/MainContentBox';

const Home = () => {
  const [search, setSearch] = useState("")
  const [mainContent, setMainContent] = useState("videos")
  return (
    <div>
      <Navbar search={search} setSearch={setSearch}/>
      <MainContentBox mainContent={mainContent} setMainContent={setMainContent} />
    </div>
  )
}

export default Home
