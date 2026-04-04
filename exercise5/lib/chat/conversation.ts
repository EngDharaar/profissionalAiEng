import { db } from "@/db/drizzle";
import { conversation, messages } from "@/db/schema";
import { desc, eq } from "drizzle-orm";
import { nanoid } from "nanoid";


export async function createConversation(userId:string,title?:string){
    const converId=nanoid()
    await db.insert(conversation)
    .values({
        id:converId,
        title:title || "New Conversatoin",
        userId,
    })
    return converId
}

export async function getConversation(userId:string){
   return await db.select()
    .from(conversation)
    .where(eq(conversation.userId,userId))
    .orderBy(desc(conversation.updatedAt))
    
}
export async function getUserById(conversationId:string,userId:string){
    const result=await db.select()
    .from(conversation)
    .where(eq(conversation.id,conversationId))
    .limit(1)
    const conv=result[0]
    if(!conv || conv.userId!==userId){
        return null 
    }
    return conv
}