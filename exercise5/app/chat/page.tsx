import { createConversation } from '@/lib/chat'
import { getUserInfo } from '@/server/user'
import { redirect } from 'next/navigation'
import React from 'react'

const NewChatPage = async() => {
    const user=await getUserInfo()
if(!user){
    redirect("/signin")
}
const conversationId=await createConversation(user.user.id)
redirect(`/chat/${conversationId}`)
}

export default NewChatPage