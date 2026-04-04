import { db } from "@/db/drizzle"
import { conversation, messages } from "@/db/schema"
import { UIMessage } from "ai"
import { eq } from "drizzle-orm"

export async function loadChat(converStionId:string):Promise<UIMessage[]>{
const message=await db
.select()
.from(messages)
.where(eq(messages.conversationId,converStionId))
.orderBy((messages.createdAt))
return message.map((msg)=>({
    id:msg.id,
    role:msg.role as "user"|"assistant",
    parts:[{type:"text",text:msg.content}]
}))
}
export async function saveChat({chatId,message}:{chatId:string,message:UIMessage[]}):Promise<void>{
const conv=await db
.select({userId:conversation.userId})
.from(conversation)
.where(eq(conversation.id,chatId))
.limit(1);
if(conv.length===0){
throw new Error("conversation not found")
}
const existingMessage=await db
.select({id:messages.id})
.from(messages)
.where(eq(messages.conversationId,chatId))
const existingMessageId=existingMessage.map((m)=>m.id);
const newMessage= message.filter((msg)=>!existingMessageId.includes(msg.id))

if(newMessage.length >0){
    const messageData=newMessage.map((msg)=>{
        const textPart=msg.parts.find((part)=>part.type==="text");
        const content=textPart?.text || ""
        return {
            id:msg.id,
            content,
            role:msg.role,
            conversationId:chatId,
            userId:conv[0].userId
        }
    })

    await db.insert(messages)
    .values(messageData)
}
await db.update(conversation)
.set({
    updatedAt:new Date()
})
.where(eq(conversation.id,chatId))

}
