import React from 'react'
import videoData from "../data/videoData"

const AdddataInDb = () => {

  async function urlToFile(url, filename) {
    const response = await fetch(url);
    const blob = await response.blob();
    return new File([blob], filename, { type: blob.type });
  }
  async function handleVideoData() {
  try {
    for (const video of videoData) {
      console.log("Processing:", video.title);

      const thumbnailFile = await urlToFile(video.thumbnail, `thumbnail_${Date.now()}.jpg`);
      const videoFile = await urlToFile(video.videoFile, `video_${Date.now()}.mp4`);

      const formData = new FormData();
      formData.append('title', video.title);
      formData.append('description', video.description);
      formData.append('thumbnail', thumbnailFile);
      formData.append('videoFile', videoFile);

      const res = await fetch("http://localhost:8000/api/v1/videos/publishVideo", {
        method: "POST",
        body: formData,
        credentials: "include"
      });

      const response = await res.json();

      if (res.ok) {
        console.log("✅ Success:", video.title);
      } else {
        console.error("❌ Failed:", video.title, response);
      }
    }
  } catch (error) {
    console.error("⭐⭐", error.message);
  }
}


  return (
    <div className='fixed bottom-0'>
      <button className='bg-blue-400 px-2 py-1 border rounded-lg' onClick={handleVideoData}>Add videos</button>
    </div>
  )
}

export default AdddataInDb

