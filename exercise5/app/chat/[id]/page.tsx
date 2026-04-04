// import Chat from '@/components/Chat'
// import Chat from '@/components/Chat'
import Chat from '@/components/Chat'
import { getUserById, loadChat } from '@/lib/chat'
import { getUserInfo } from '@/server/user'
import { redirect } from 'next/navigation'

interface PageProps {
    params:Promise<{id:string}>
    // params:{id:string}
}
const ChatPage = async({params}:PageProps) => {
    const {id}=await params;
    console.log("id..",id)
    const user=await getUserInfo()
    console.log("user",user?.user.id)
        if(!user){
            redirect('/signin')
        }
        const conversation=await getUserById(id,user.user.id)
        console.log("conversation...",conversation)
        if(!conversation){
            redirect('/chat')
        }
       const  initialMessage=await loadChat(id)
       console.log("initialMessage..",initialMessage)
  return   ( 
  <Chat
  conversationId={id}
  initialMessages={initialMessage}

  />


)
}

export default ChatPage