import LogoutButton from "@/components/ui/logoutButton";
import ScreenContainer from "@/components/ui/screenContainer";
import Typography from "@/components/ui/typography";
import { useAuth } from "@/contexts/AuthContext"

export default function SubmitPage(){
  const { user } = useAuth();

  console.log(user)
  return (
    <ScreenContainer>
      <div className="grid sm:grid-cols-4 grid-rows-3 w-full h-150 grid-cols-1 gap-5 mt-5 p-5">
        <div className="bg-slate-500 rounded-xl flex justify-center items-center flex-col">
          <Typography variant="h1" isBold>Hey there, {user?.name}.</Typography>
          <Typography>It's funny lol</Typography>
          <LogoutButton/>
        </div>

        <div className="bg-red-200 col-span-3 row-span-2">
          <h1>test</h1>
        </div>
      </div>

    </ScreenContainer>
  )
  
}