import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import LogoutButton from "@/components/ui/logoutButton";
import ScreenContainer from "@/components/ui/screenContainer";
import Typography from "@/components/ui/typography";
import { useAuth } from "@/contexts/AuthContext";
import { useState } from "react";
import IsVerifiedText from "@/components/ui/isVerified";

export default function MyAccountPage(){
  
  const { user } = useAuth(); 

  const [hasFailed, setHasFailed] = useState({
    hasFailed: false,
    errorMessage: "", 
    errorCode: 200,
    hasFinished: false
  });

  async function SendDeleteRequest(){
    const res = await fetch("http://localhost:3000/api_v1/users/delete", 
    {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      credentials: "include",
      body: JSON.stringify({
        username: usernameState,
        password: passwordState
      })
    }, );

    const data = await res.json();

    if(!res.ok){
      console.log("Something went terribly wrong my guy");

      setHasFailed({
        hasFailed: true,
        errorMessage: data.errorMessage,
        errorCode: res.status,
        hasFinished: true
      })
    } else {
      setHasFailed({
        hasFailed: false,
        errorMessage: data.success,
        errorCode: res.status,
        hasFinished: true
      })
    }
  }

  const [usernameState, setUsernameState] = useState("");
  const [passwordState, setPasswordState] = useState("");

  return (
    <ScreenContainer centerContent>
      <div className="mt-10 text-center flex items-center flex-col">
        <Typography variant="h1" isBold>My Account</Typography>
        <Typography variant="h3">Username: {user?.name || "User"}</Typography>
        
        {(user?.role !== "member" && user?.role !== "admin") && (<div className="border border-gray-500 p-5 m-10 flex justify-center flex-col items-center">
          <IsVerifiedText role={user?.role}/>
          <Typography variant="subtitle">Verification only proves you are a member of the Snip Snips, and is required before you can submit or view any quotes.</Typography>
          <Typography variant="subtitle">Verification is not an automatic process, and is manually handled by Fern.</Typography>
          <Typography variant="subtitle" >Contact Fern with Account Proof to be verified.</Typography>
        </div>)}

        {(user?.role !== undefined && user?.role !== "unverified") && (<div className="border border-gray-500 p-5 m-10 flex justify-center flex-col items-center">
          <IsVerifiedText role={user?.role}/>
          <Typography variant="subtitle">You have proven you are a member of the Snip Snips, and have been verified by Fern!</Typography>
          <Typography variant="subtitle">You should now have access to the full Quotes list, and you can now submit new Quotes.</Typography>
        </div>)}
        
      </div>
      
      <div className="mt-10 flex flex-col justify-center items-center">
        <LogoutButton/>

        <span className="mt-10">
          <Typography variant="p" isCentered customTextColor="text-red-400">-- DANGER ZONE -- </Typography>
        </span>
        
        <Dialog onOpenChange={(isOpen) => {
          if(isOpen == false && (hasFailed.hasFailed === false && hasFailed.hasFinished)){
            window.location.reload();
          }
        }}>
          <DialogTrigger render={<Button>Delete My Account</Button>}/>

          <DialogContent>
            <DialogHeader>Are you sure you want to Delete your account?</DialogHeader>
            <DialogDescription>Deleting your account will permanently remove your account, and can not be undone. It will also delete all your submitted content.</DialogDescription>

              <div className="flex justify-center">
                <Typography isDark isCentered>Confirm your Credentials before proceeding.</Typography>
              </div>

              {hasFailed.hasFailed && <div className="bg-red-400 p-5 rounded-xl text-red-100 text-center">{hasFailed.errorMessage}</div>}
              {(hasFailed.hasFailed === false && hasFailed.hasFinished) && <div className="bg-green-200 p-5 rounded-xl text-green-800 text-center">{hasFailed.errorMessage}</div>}

              
              <form className="text-center ">
                <Label htmlFor="username" className="text-center">Username</Label>
                <Input type="text" name="username" id="username" placeholder="JaneDoe123" className="mt-5" onChange={(e) => {
                  setUsernameState(e.target.value)
                }}></Input>

                <Label htmlFor="password" className="mt-5">Password</Label>
                <Input type="password" name="password" id="password" placeholder="AV3ryS4feP4ssw0rd" onChange={(e) => {
                  setPasswordState(e.target.value)
                }}></Input>
                
                <Button disabled={hasFailed.hasFailed === false && hasFailed.hasFinished} onClick={SendDeleteRequest} className={"mt-5"}>Submit</Button>
            </form>
          </DialogContent>
        </Dialog>
        
      </div>
    </ScreenContainer>
  )
}