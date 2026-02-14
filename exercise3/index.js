import OpenAI from "openai";
import dotenv from 'dotenv'
import fs from 'fs'
dotenv.config()
const openai=new OpenAI({
    apiKey:process.env.OPENAI_API_KEY
})

const mpe=await openai.audio.speech.create({
    model:"gpt-4o-mini-tts",
    voice:"alloy",
    input:"hellow how are ",
    instructions:"very slowly"
})

const buffer= Buffer.from(await mpe.arrayBuffer())
if(!fs.existsSync){
    fs.mkdirSync("speak")
}
fs.writeFileSync('speak/speach.mp3',buffer)
