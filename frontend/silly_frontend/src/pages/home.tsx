import LogoutButton from "@/components/ui/logoutButton";
import ScreenContainer from "@/components/ui/screenContainer";
import TestTokens from "@/components/ui/testTokens";

export default function HomePage(){
  return (
    <ScreenContainer>
      <h1 className="text-white">test</h1>

      <TestTokens/>
      <LogoutButton/>
    </ScreenContainer>
  )
}