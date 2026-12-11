import { DatabaseCheckIcon, HomeIcon, LayoutDashboardIcon, UserIcon } from "lucide-react"
import NavbarLinks from "./navbarLinks"
import ScreenContainer from "./screenContainer"
import Typography from "./typography"
import { Separator } from "./separator"
import GetGreetingMessage from "@/functions/getGreetingMessage"
import { useAuth } from "@/contexts/AuthContext"
import type { ReactNode } from "react"

interface sp {
  children?: ReactNode
}

export default function AdminNavbar({children}:sp){
  const { user } = useAuth(); 

  return (
  <ScreenContainer excludeNavbar>
      <div className="grid sm:grid-cols-5 w-full sm:h-screen grid-cols-1">
        
        <div className="w-full bg-slate-700 p-5">
          <Typography variant="h1" isBold>Snip Snips Quotes</Typography>
          <Typography variant="subtitle" style="pt-5 pb-5">{GetGreetingMessage()}, {user?.name[0].toUpperCase()}{user?.name.substring(1, user?.name.length)}.</Typography>

          <Separator/>

          <div className="flex flex-col text-white mt-5">
            <Typography variant="subtitle">- General</Typography>
            <NavbarLinks href="/admin_dashboard" icon={<LayoutDashboardIcon/>} useFullWidth>Admin Dashboard</NavbarLinks>
            <NavbarLinks href="/admin_dashboard/users" icon={<UserIcon/>} useFullWidth>Manage Users</NavbarLinks>
            <NavbarLinks href="/admin_dashboard/quotes" icon={<DatabaseCheckIcon/>} useFullWidth>Manage Quotes</NavbarLinks>

            <Typography variant="subtitle" style="mt-5">- Leave</Typography>
            <NavbarLinks href="/" icon={<HomeIcon/>} useFullWidth>Return Home</NavbarLinks>

          </div>
        </div>

        <div className="w-full col-span-4 bg-white p-5 flex items-center flex-col">
          {children}
        </div>
      </div>
    </ScreenContainer>)
}

