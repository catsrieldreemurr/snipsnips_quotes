import { Button } from "@/components/ui/button";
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
        

        <Button>Delete My Account</Button>
      </div>
    </ScreenContainer>
  )
}