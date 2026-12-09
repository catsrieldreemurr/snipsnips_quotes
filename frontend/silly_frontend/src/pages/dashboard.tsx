import LogoutButton from "@/components/ui/logoutButton";
import ScreenContainer from "@/components/ui/screenContainer";
import Typography from "@/components/ui/typography";
import { useAuth } from "@/contexts/AuthContext"

export default function Dashboard(){
  const { user } = useAuth();

  console.log(user)
  return (
    <ScreenContainer>
      <Typography variant="h1">Hello, {user?.name}</Typography>
      <LogoutButton/>
    </ScreenContainer>
  )
  
}