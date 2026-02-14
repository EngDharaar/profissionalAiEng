import OpenAI from "openai";
import dotenv from 'dotenv'
import fs from 'fs'
dotenv.config()
const openai=new OpenAI({
    apiKey:process.env.OPENAI_API_KEY
})
const mp3=await openai.audio.speech.create({
    model:"gpt-4o-mini-tts",
    voice:"ash",
    input:"helow , how are you",
    instructions:"very slowly"
})
const buffer=Buffer.from(await mp3.arrayBuffer())
fs.writeFileSync('audio/mood.mp3',buffer)