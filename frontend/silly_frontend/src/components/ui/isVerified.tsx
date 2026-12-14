import { CheckIcon, CircleXIcon, HammerIcon } from "lucide-react"
import Typography from "./typography"

interface sp {
  role: string | undefined
}

export default function IsVerifiedText({role}: sp){
  if (role === "unverified"){
    return(
      <div className="flex flex-row text-white gap-2">
         <Typography>You have not been Verified.</Typography>
         <CircleXIcon/>
      </div>
    )
  }
  
  else if(role === "member"){
    return(
      <div className="flex flex-row text-white gap-2">
         <Typography>You are Verified!</Typography>
         <CheckIcon/>
      </div>
    )
  }

  else if (role === "admin"){
    return (
      <div className="flex flex-row text-white gap-2">
         <Typography>You are an Admin.</Typography>
         <HammerIcon/>
      </div>
    )
  }

  else {
    return (
      <div className="flex flex-row text-white gap-2">
         <Typography>Your role is {role}</Typography>
         <CircleXIcon/>
      </div>
    )
  }
}