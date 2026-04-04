
"use server"

import { auth } from "@/lib/auth"
import { headers } from "next/headers"



// Signup
export async function signup(email: string, password: string) {
    const user = await auth.api.signUpEmail({
        body: {
            name: email.split("@")[0],
            email,
            password,
        },
    })
    return user
}
// signin


export async function signin(email:string,password:string){
const user =await auth.api.signInEmail({
    body:{
        email,
        password
    }
})
return user
}
// get user info
export async function getUserInfo(){
    const session =await auth.api.getSession({
        headers:await headers()
    })
    return session
}
