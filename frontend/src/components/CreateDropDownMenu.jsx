import { Button, DropdownMenu } from '@radix-ui/themes'
import React from 'react'

const CreateDropDownMenu = () => {
  return (
    <div>
      <DropdownMenu.Root>
	<DropdownMenu.Trigger>
		<Button variant="soft" color='blue'>
			Create
			<DropdownMenu.TriggerIcon />
		</Button>
	</DropdownMenu.Trigger>
	<DropdownMenu.Content>
		<DropdownMenu.Item> Video</DropdownMenu.Item>
        <DropdownMenu.Separator/>
		<DropdownMenu.Item>Twitch</DropdownMenu.Item>
	</DropdownMenu.Content>
</DropdownMenu.Root>

    </div>
  )
}

export default CreateDropDownMenu
