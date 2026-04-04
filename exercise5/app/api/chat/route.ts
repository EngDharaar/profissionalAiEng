import { openai } from "@ai-sdk/openai";
import { convertToModelMessages, streamText, UIMessage ,tool, stepCountIs} from "ai";
import {z} from "zod";

export async function POST(request:Request){
    const {messages}:{messages:UIMessage[]}=await request.json()

    const result=await streamText({
        model:openai('gpt-4o'),
        messages:await convertToModelMessages(messages),
      tools:{
          weather:tool({
            description:"get the weather in a location (fahrenheit)",
            inputSchema:z.object({
              location:z.string().describe("the location get the weather for")
            }),
            execute:async({location})=>{
              // const temperature=Math.random()*(90-32)+32
              // return {
              //   location,temperature
              // }
                const response=await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${process.env.OPEN_WEAHER_API_KEY}`)
                const data=await response.json()
                return {
                  temperature:data.main.temp,
                  location
                }
            }
          }),
          converFahrenheitToCelsius:tool({
            description:"conver temperature fahrenheit to celsius",
            inputSchema:z.object({
              temperature:z.number().describe("the temperature in fahrenheit to celsius")
            }),
            execute:async({temperature})=>{
              const celsius=Math.random()*(92-23)+21
              return {
                celsius,
                temperature
              }
            }
          })
        }
    })
    return result.toUIMessageStreamResponse()
}
