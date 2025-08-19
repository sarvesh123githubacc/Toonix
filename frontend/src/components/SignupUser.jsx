import React from 'react'
import { Button, Dialog, Flex, Text, TextField } from '@radix-ui/themes'
import { useState } from 'react'
import { Globe } from 'lucide-react'

const SignupUser = () => {
    const [fullName, setFullName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [username, setUsername] = useState("")
    const [avatar, setAvatar] = useState(null)
    const [coverImage, setCoverImage] = useState(null)

    async function handleSubmit() {
        const formData = new FormData();
        formData.append('fullName', fullName);
        formData.append('email', email);
        formData.append('password', password);
        formData.append('username', username);
        formData.append('avatar', avatar);
        if (coverImage) formData.append('coverImage', coverImage);
        let response;
        try {
            const res = await fetch("http://localhost:8000/api/v1/users/register", {
                method: "POST",
                body: formData
            })

            response = await res.json();
            console.log(response)
        } catch (error) {
            console.log("⭐⭐", error.stack)
        }

        if (response.statusCode != 200) {
            alert("Cannot register user at this moment :/")
        }
        alert("User registered successfully!!")

    }
    return (
        <div>
            <Dialog.Root >
          <Dialog.Trigger>
            <button className='bg-gradient-to-br hover:cursor-pointer from-teal-700 to-[#5F78EA] bg-clip-text text-transparent font-medium px-2 py-1 border-[#1B1F22] rounded-md text-lg'>Signup</button>
          </Dialog.Trigger>

          <Dialog.Content maxWidth="450px">
            <Flex direction={"column"} align={'center'}>
              <Dialog.Title size={"6"}>SignUp</Dialog.Title>
              <Dialog.Description size="2" mb="4">
                Create an account on Toonix
              </Dialog.Description>
            </Flex>
            <Flex direction="column" gap="3">
              <label>
                <Text as="div" size="3" mb="1" weight="bold">
                  Full Name
                </Text>
                <TextField.Root
                  value={fullName}
                  onChange={e => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                />
              </label>
              <label>
                <Text as="div" size="3" mb="1" weight="bold">
                  Username
                </Text>
                <TextField.Root
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  placeholder="Enter a Username"
                />
              </label>
              <label>
                <Text as="div" size="3" mb="1" weight="bold">
                  Email
                </Text>
                <TextField.Root type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Enter your email"
                />
              </label>
              <label>
                <Text as="div" size="3" mb="1" weight="bold">
                  Password
                </Text>
                <TextField.Root
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Set a strong Password"
                />
              </label>
              <label>
                <Text as="div" size="3" mb="1" weight="bold">
                  Browse Avatar File
                </Text>
                <Button>
                  <Globe size={"20"} />
                  <input
                    onChange={e => setAvatar(e.target.files[0])}
                    type="file" className='w-19' />
                </Button>
              </label>
              <label>
                <Text as="div" size="3" mb="1" weight="bold">
                  Browse Cover Image File
                </Text>
                <Button>
                  <Globe size={"20"} />
                  <input
                    onChange={e => setCoverImage(e.target.files[0])}
                    type="file" className='w-19' />
                </Button>
              </label>
            </Flex>

            <Flex gap="3" mt="4" justify="end">
              <Dialog.Close>
                <Button variant="soft" color="gray">
                  Cancel
                </Button>
              </Dialog.Close>
              <Dialog.Close>
                <Button onClick={handleSubmit}>SignUp</Button>
              </Dialog.Close>
            </Flex>
          </Dialog.Content>
        </Dialog.Root>
        </div>
    )
}

export default SignupUser
