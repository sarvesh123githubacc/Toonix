import { Button, Card, Dialog, Flex, Text, TextArea, TextField } from '@radix-ui/themes'
import { Globe } from 'lucide-react'
import React from 'react'
import { useState } from 'react'

const PublishVideo = () => {
    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [videoFile, setVideoFile] = useState(null)
    const [thumbnailFile, setThumbnailFile] = useState(null)
    async function handleSubmit() {
        const formdata = new FormData
        formdata.append('title', title)
        formdata.append('description', description)
        formdata.append('videoFile', videoFile)
        formdata.append('thumbnail', thumbnailFile)

        const res = await fetch("http://localhost:8000/api/v1/videos/publishVideo", {
            method: "POST",
            body: formdata,
            credentials: "include"
        })

        const response = await res.json();

        if (response.statusCode > 250) {
            alert("Cannot Upload video at this moment")
        }

        alert("Video uploaded !!")
        
    }
    return (
        <div>
            <Dialog.Root>
                <Dialog.Trigger>
                    <Button variant='soft' color='blue'>Upload video</Button>
                </Dialog.Trigger>

                <Dialog.Content maxWidth="450px">
                    <Flex justify={'center'}>
                    <Dialog.Title size={"6"}>Upload video</Dialog.Title>
                    </Flex>
                    <Dialog.Description size="2" mb="4">
                        Upload a Video
                    </Dialog.Description>

                    <Flex direction="column" gap="3">
                        <label>
                            <Text as="div" size="3" mb="1" weight="bold">
                                Title
                            </Text>
                            <TextField.Root
                            value={title}
                            onChange={e=>setTitle(e.target.value)}
                                placeholder="Enter Title of the Video"
                            />
                        </label>
                        <label>
                            <Text as="div" size="3" mb="1" weight="bold">
                                Description
                            </Text>
                            <TextField.Root
                                value={description}
                            onChange={e=>setDescription(e.target.value)}
                                placeholder="Enter Description"
                            />
                        </label>
                        <label>
                            <Text as="div" size="3" mb="1" weight="bold">
                                Browse Video File
                            </Text>
                            {/* <Button>
                                <Globe size={"20"}/> */}
                            <input type="file"  onChange={e=>setVideoFile(e.target.files[0])} className=''/>
                            {/* </Button> */}
                        </label>
                        <label>
                            <Text as="div" size="3" mb="1" weight="bold">
                                Browse Thumbnail File
                            </Text>
                            {/* <Button>   */}
                            {/* <Globe size={"20"}/> */}
                            <input type="file" onChange={e=>setThumbnailFile(e.target.files[0])} className=''/>
                            {/* </Button> */}
                        </label>
                    </Flex>

                    <Flex gap="3" mt="4" justify="end">
                        <Dialog.Close>
                            <Button variant="soft" color="gray">
                                Cancel
                            </Button>
                        </Dialog.Close>
                        <Dialog.Close>
                            <Button onClick={handleSubmit}>Submit</Button>
                        </Dialog.Close>
                    </Flex>
                </Dialog.Content>
            </Dialog.Root>

        </div>

        // <div className='flex justify-center items-center h-screen'>
        //     <Card>
        //     <div className='w-[60vw] h-[80vh]'>
        //         <form action="">
        //             <div className='flex'>
        //                 <div className='flex flex-col gap-5 justify-center items-center w-[30vw] h-[80vh]'>
        //                     <div className='border h-[20vh] border-dashed flex flex-col items-center justify-center '>
        //                         <p className=''>Browse Video Files to Upload</p>
        //                         <input type="file" className='' />
        //                     </div>
        //                     <div className='border h-[20vh] border-dashed flex flex-col items-center justify-center '>
        //                         <p className=''>Browse Thumbnail File to Upload</p>
        //                         <input type="file" className='' />
        //                     </div>
        //                 </div>
        //                 <div className='flex flex-col gap-5 justify-center'>
        //                     {/* <Flex direction={"column"}> */}
        //                         <label>
        //                     <Text as="div" size="3" mb="1" weight="bold">Title</Text>
        //                     <input type="text" placeholder='Title of the video' className='border border-white rounded-sm p-1 w-100' />
        //                     </label>
        //                     <label>
        //                     <Text as="div" size="3" mb="1" weight="bold">Description</Text>
        //                     <input type="text" placeholder='Description of the video' className='border border-white rounded-sm p-1 w-100 h-20 pb-13' />
        //                     </label>
        //                     {/* </Flex> */}
        //                 </div>
        //             </div>
        //             {/* <TextField.Root placeholder="…">
        //             <TextField.Slot>

        //             </TextField.Slot>
        //         </TextField.Root> */}
        //         </form>
        //     </div>
        //     </Card>
        // </div>
    )
}

export default PublishVideo
