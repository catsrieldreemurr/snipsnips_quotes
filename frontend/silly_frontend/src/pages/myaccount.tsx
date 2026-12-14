import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import LogoutButton from "@/components/ui/logoutButton";
import ScreenContainer from "@/components/ui/screenContainer";
import Typography from "@/components/ui/typography";
import { useAuth } from "@/contexts/AuthContext";

export default function MyAccountPage(){
  
  const { user } = useAuth(); 

  return (
    <ScreenContainer centerContent>
      <div className="mt-10 text-center">
        <Typography variant="h1" isBold>My Account</Typography>
        <Typography>Username: {user?.name || "User"}</Typography>
        
      </div>
      
      <div className="mt-10 flex flex-col justify-center items-center">
        <LogoutButton/>

        <span className="mt-10">
          <Typography variant="p" isCentered customTextColor="text-red-400">-- DANGER ZONE -- </Typography>
        </span>
        
        <Dialog>
          <DialogTrigger render={<Button>Delete My Account</Button>}/>

          <DialogContent>
            <DialogHeader>Are you sure you want to Delete your account?</DialogHeader>
            <DialogDescription>Deleting your account will permanently remove your account, and can not be undone. It will also delete all your submitted content.</DialogDescription>

              <div className="flex justify-center">
                <Typography isDark isCentered>Confirm your Credentials before proceeding.</Typography>
              </div>
              
              <form className="text-center ">
                <Label htmlFor="username" className="text-center">Username</Label>
                <Input type="text" name="username" id="username" placeholder="JaneDoe123" className="mt-5"></Input>

                <Label htmlFor="password" className="mt-5">Password</Label>
                <Input type="password" name="password" id="password" placeholder="AV3ryS4feP4ssw0rd"></Input>
                
                <Button>Submit</Button>
            </form>
          </DialogContent>
        </Dialog>
        
      </div>
    </ScreenContainer>
  )
}