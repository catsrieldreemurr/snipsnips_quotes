import ScreenContainer from "@/components/ui/screenContainer";
import { useAuth } from "@/contexts/AuthContext";

export default function AdminDashboard(){
  const { user } = useAuth();
  return ( 
    <ScreenContainer>
      <h1>Hello, {user?.name}</h1>
    </ScreenContainer>
  )
}