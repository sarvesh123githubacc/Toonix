import { Button, DropdownMenu, Flex, Text, TextField, Dialog } from '@radix-ui/themes'
import React, { useState } from 'react'

const CommentDropdown = ({ comment }) => {
    const comment_id = comment?._id
    const [openEditDialog, setOpenEditDialog] = useState(false)
    const [editComment, setEditComment] = useState(comment?.content)

    async function handleSaveEditedComment(){
        try {
            const res = await fetch("http://localhost:8000/api/v1/comments/c/" + comment_id, {
                method: "PATCH",
                body: JSON.stringify({
                    newComment: editComment
                }),
                credentials: "include",
                headers: {
                    "Content-Type" : "application/json"
                }
           })
    
           const response = await res.json();
           if (response.statusCode<250) {
            alert("Comment Updated!!")
           }
        } catch (error) {
            console.log("Error in editing comment", error)
        }
    }

    async function handleDeleteCommentBtn(){
        try {
            const res = await fetch("http://localhost:8000/api/v1/comments/c/" + comment_id,{
                credentials: "include",
                method: "DELETE"
            })
            const response = await res.json();
            if (response?.statusCode < 250) {
                alert("Comment Deleted !")
            }
        } catch (error) {
            console.log("Error in Deleting comment", error)            
        }
    }
    return (
        <div>
            <DropdownMenu.Root>
                <DropdownMenu.Trigger>
                    <Button variant="ghost" color="blue">
                        <DropdownMenu.TriggerIcon />
                    </Button>
                </DropdownMenu.Trigger>

                <DropdownMenu.Content>
                    <DropdownMenu.Item
                        shortcut="⌘ E"
                        onSelect={(e) => {
                            e.preventDefault()
                            setOpenEditDialog(true)
                        }}
                    >
                        Edit
                    </DropdownMenu.Item>

                    <DropdownMenu.Separator />

                    <DropdownMenu.Item onClick={handleDeleteCommentBtn} shortcut="⌘ ⌫" color="red">
                        Delete
                    </DropdownMenu.Item>
                </DropdownMenu.Content>
            </DropdownMenu.Root>

            <Dialog.Root open={openEditDialog} onOpenChange={setOpenEditDialog}>
                <Dialog.Content maxWidth="450px">
                    <Dialog.Title></Dialog.Title>
                    <Dialog.Description>
                    </Dialog.Description>

                    <Flex direction="column" gap="3">
                        <label>
                            <Text as="div" size="2" mb="1" weight="bold">
                                Edit Comment
                            </Text>
                            <TextField.Root
                                defaultValue={editComment}
                                onChange={(e)=>setEditComment(e.target.value)}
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
                            <Button onClick={handleSaveEditedComment}>Save</Button>
                        </Dialog.Close>
                    </Flex>
                </Dialog.Content>
            </Dialog.Root>
        </div>
    )
}

export default CommentDropdown