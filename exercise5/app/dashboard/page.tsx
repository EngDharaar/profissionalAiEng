import LogOut from "@/components/ui/LogOut"
import { getUserInfo } from "@/server/user"
import { redirect } from "next/navigation"

const page =async () => {
    const user=await getUserInfo()
    if(!user){
        redirect('/signin')
    }
  return (
    <div>
        {user?.user.email}
        <LogOut/>
    </div>
  )
}

export default page