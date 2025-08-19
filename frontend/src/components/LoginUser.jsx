import { Button, Dialog, Flex, Text, TextField } from '@radix-ui/themes'
import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const LoginUser = () => {
  const navigate = useNavigate()
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    async function handleSubmit(){
      const data = {
        email,
        password
      }

      try {
        const res = await fetch("http://localhost:8000/api/v1/users/login",{
          method: "POST",
          headers: {
            "content-Type": "application/json"
          },
          credentials: "include",
          body: JSON.stringify(data)
        })
  
        const response = await res.json();
        if (response.statusCode >250) {
          alert("Cannot Login at this moment :/")
        }

        alert("Logged In!!")
        navigate("/home")
      } catch (error) {
        console.log("📷", error.stack)
      }
    }

  return (
    <div>
      <Dialog.Root>
          <Dialog.Trigger>
            <button className='text-white bg-gradient-to-br from-teal-700 to-[#5F78EA] hover:cursor-pointer px-2 py-1 border-black rounded-md text-lg font-medium'>Login</button>
          </Dialog.Trigger>

          <Dialog.Content maxWidth="450px">
            <Flex direction={"column"} align={'center'}>
            <Dialog.Title size={"6"}>Login</Dialog.Title>
            <Dialog.Description size="2" mb="4">
              Login if you already have an account
            </Dialog.Description>
            </Flex>
            <Flex direction="column" gap="3">
              <label>
                <Text as="div" size="3" mb="1" weight="bold">
                  Email
                </Text>
                <TextField.Root
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Enter your Email"
                />
              </label>
              <label>
                <Text as="div" size="3" mb="1" weight="bold">
                  Password
                </Text>
                <TextField.Root
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Enter your password"
                />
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
  )
}

export default LoginUser
