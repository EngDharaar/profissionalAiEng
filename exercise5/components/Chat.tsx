"use client"
import { useSession } from '@/lib/auth-client'
import { useChat } from '@ai-sdk/react'
import { DefaultChatTransport, UIMessage } from 'ai'

import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { Button } from './ui/button'
import {Bot} from 'lucide-react'
import { useRouter } from 'next/navigation'

// import { conversation } from '@/db/schema'
interface ChatProps {
    initialMessages:UIMessage[],
    conversationId:string,
    conversationTitle?:string
}

const Chat = ({initialMessages=[],conversationTitle="New Message",conversationId}:ChatProps) => {
    const {data:session}=useSession()
        const router=useRouter()
    const {messages,sendMessage,stop,error,status}=useChat({
        id:conversationId,
        messages:initialMessages,
        transport:new DefaultChatTransport({
            api:'/api/chat',
            prepareSendMessagesRequest({messages,id}){
                return {
                    body:{
                        messages:messages[messages.length-1],
                        id
                    }
                }
            }
        })
    })
    if(!session){
return null
    }

  return (
     <div className="flex flex-col h-screen bg-white">
      {/* Header */}
      <div className="bg-white border-b border-rose-100 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Avatar  className="h-9 w-9">
              <AvatarImage src={session.user.image || ''} />
              <AvatarFallback className="bg-rose-500 text-white font-medium">
                {session.user.name?.charAt(0) || 'U'}
              </AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-lg font-semibold text-gray-900">
                {conversationTitle || 'AI Chat'}
              </h1>
              <p className="text-sm text-rose-500">Chat with AI Assistant</p>
            </div>
          </div>
          <Button 
            variant="outline" 
            onClick={() => router.push('/dashboard')}
            className="border-rose-200 text-rose-600 hover:bg-rose-50"
          >
            Back to Dashboard
          </Button>
        </div>
      </div>

      {/* message */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-4xl mx-auto space-y-6">

        </div>
        </div>

                  {messages.length === 0 && (
                     <div className="text-center py-20">
                       <div className="w-16 h-16 mx-auto mb-6 bg-rose-100 rounded-full flex items-center justify-center">
                         <Bot className="h-8 w-8 text-rose-500" />
                       </div>
                       <h3 className="text-xl font-semibold text-gray-900 mb-2">
                         Start a conversation
                       </h3>
                       <p className="text-gray-500">
                         Ask me anything! I'm here to help.
                       </p>
                     </div>
                   )}


      </div>
  )
}

export default Chat