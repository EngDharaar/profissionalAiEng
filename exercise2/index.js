import OpenAI from "openai";
import dotenv from 'dotenv'
dotenv.config()
const openai=new OpenAI({
    apiKey:process.env.OPENAI_API_KEY
})

const generate_text=async(prompt)=>{
    const response=await openai.chat.completions.create({
        model:"gpt-3.5-turbo",
        messages:[{role:"user",content:prompt}],
        max_completion_tokens:150,
        stream:true
    })
    let fullResponse=""
    for await (const chunk of response){
        const content=await chunk.choices[0]?.delta?.content || ""
        if(content){
       process.stdout.write(content)
       fullResponse+=content
        }
        
    }
    return fullResponse
}
const result=await generate_text("explain java script")
console.log(result)