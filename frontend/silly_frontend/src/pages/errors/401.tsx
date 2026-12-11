import ScreenContainer from "@/components/ui/screenContainer";
import Typography from "@/components/ui/typography";

export default function Unauthorized(){
  return ( 
    <ScreenContainer>
      <div className="flex justify-center items-center flex-col h-screen">
        <Typography variant="h1" isBold>You do not have access to this page.</Typography>
        <Typography>Your account does not have access to this page. Try again later, or contact Fern if you believe you should have access.</Typography>
      </div>

    </ScreenContainer>
  )
}