import OpenAI from "openai";
import dotenv from 'dotenv'
import fs from 'fs'
dotenv.config()
const api=new OpenAI({
    apiKey:process.env.OPENAI_API_KEY
})

const tesxt=async()=>{
    const result=await api.audio.transcriptions.create({
        model:"gpt-4o-mini-transcribe",
        file:fs.createReadStream('audio/mood.mp3')
    })
    console.log(result.text)
}
tesxt()