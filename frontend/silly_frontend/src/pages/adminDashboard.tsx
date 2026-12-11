import NavbarLinks from "@/components/ui/navbarLinks";
import ScreenContainer from "@/components/ui/screenContainer";
import { Separator } from "@/components/ui/separator";
import Typography from "@/components/ui/typography";
import { useAuth } from "@/contexts/AuthContext";
import GetGreetingMessage from "@/functions/getGreetingMessage";
import { DatabaseCheckIcon, HomeIcon, UserIcon } from "lucide-react";

export default function AdminDashboard(){
  const { user } = useAuth();

  return ( 
    <ScreenContainer excludeNavbar>
      <div className="grid sm:grid-cols-5 w-full sm:h-screen grid-cols-1">
        
        <div className="w-full bg-slate-700 p-5">
          <Typography variant="h1" isBold>Snip Snips Quotes</Typography>
          <Typography variant="subtitle" style="pt-5 pb-5">{GetGreetingMessage()} {user?.name[0].toUpperCase()}{user?.name.substring(1, user?.name.length)}.</Typography>

          <Separator/>

          <div className="flex flex-col text-white mt-5">
            <Typography variant="subtitle">- General</Typography>
            <NavbarLinks href="/" icon={<UserIcon/>}>Manage Users</NavbarLinks>
            <NavbarLinks href="/" icon={<DatabaseCheckIcon/>}>Manage Quotes</NavbarLinks>

            <Typography variant="subtitle" style="mt-5">- Leave</Typography>
            <NavbarLinks href="/" icon={<HomeIcon/>}>Return Home</NavbarLinks>

          </div>
        </div>

        <div className="w-full col-span-4 bg-white p-5 flex items-center flex-col">

        </div>
      </div>
    </ScreenContainer>
  )
}