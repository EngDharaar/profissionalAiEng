
// lesson one 

// import OpenAI from 'openai'

// import dotenv from 'dotenv'
// dotenv.config()
// const openai=new OpenAI ({
//     apiKey:process.env.OPENAI_API_KEY
// })
// const generateText=async(prompt)=>{
//     const responce=await openai.chat.completions.create({
//         model:"gpt-3.5-turbo",
//         messages:[{role:"user",content:prompt}],
//         max_completion_tokens:10,
//     })
//     return responce.choices[0].message.content
// }
// const result=await generateText("hellow, how are you")
// console.log(result)

// lessone two


import OpenAI from 'openai'
import dotenv from 'dotenv'
dotenv.config()
const openai=new OpenAI({
    apiKey:process.env.OPENAI_API_KEY
})

const generateText=async(prompt)=>{
    const responce=await openai.chat.completions.create({
        model:'gpt-3.5-turbo-0125',
        messages:[{role:"user",content:prompt}],
        max_completion_tokens:150,
        stream:true
    })
    let fullResponce="";
    for await (const chunk of responce){
        const content=chunk.choices[0]?.delta?.content || ""
        if(content){
            process.stdout.write(content)
            fullResponce+=content
        }
    }
    return fullResponce 
}
const result=await generateText("hellow, please explain java script")
console.log(result)


