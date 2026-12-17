
import Typography from "./typography";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import { useAuth } from "../../contexts/AuthContext"

import { Menu, Calendar, Book, Award, KeySquare, LockOpen, ShieldLockIcon, UserIcon, SendIcon } from "lucide-react";
import { Button } from "./button";

import NavbarLinks from "./navbarLinks";

export default function Navbar(){
  const { user } = useAuth();

  return (
    <nav className="bg-gray-800 p-5 flex flex-row justify-between items-center">
      <Typography variant="h1" isBold>Snip Snips Quotes</Typography>

      <div className="gap-5 hidden sm:flex text-white">
        <NavbarLinks href="/" icon={<Calendar/>}>Quote of the Day</NavbarLinks>
        <NavbarLinks href="/" icon={<Book/>}>All Quotes</NavbarLinks>
        <NavbarLinks href="/" icon={<Award/>}>Leaderboards</NavbarLinks>
        
        { !user && <div className="flex">
            <NavbarLinks href="/register" icon={<KeySquare/>}>Register</NavbarLinks>
            <NavbarLinks href="/login" icon={<LockOpen/>}>Log in</NavbarLinks>
          </div> }

        {user?.role.includes("member") && <div className="flex">
            <NavbarLinks href="/submit" icon={<SendIcon/>}>Submit</NavbarLinks>
          </div>}

        {user?.role.includes("admin") && <div className="flex">
            <NavbarLinks href="/submit" icon={<SendIcon/>}>Submit</NavbarLinks>
            <NavbarLinks href="/admin_dashboard" icon={<ShieldLockIcon/>}>Admin</NavbarLinks>
          </div>}
        
        {user && <div className="flex">
            <NavbarLinks href="/myAccount" icon={<UserIcon/>}>My Account</NavbarLinks>
          </div>}
        
      </div>

      <div className="sm:hidden flex">
        <Popover>
          <PopoverTrigger render={<Button><Menu/></Button>}></PopoverTrigger>

          <PopoverContent> 
            <NavbarLinks href="/" icon={<Calendar/>}>Quote of the Day</NavbarLinks>
            <NavbarLinks href="/" icon={<Book/>}>All Quotes</NavbarLinks>
            <NavbarLinks href="/" icon={<Award/>}>Leaderboards</NavbarLinks>

            { !user && <div>
                <NavbarLinks href="/register" icon={<KeySquare/>}>Register</NavbarLinks>
                <NavbarLinks href="/login" icon={<LockOpen/>}>Log in</NavbarLinks>
              </div> }

            {user?.role.includes("member") && <div>
                <NavbarLinks href="/submit" icon={<SendIcon/>}>Submit</NavbarLinks>
              </div>}

            {user?.role.includes("admin") && <div>
                <NavbarLinks href="/submit" icon={<SendIcon/>}>Submit</NavbarLinks>
                <NavbarLinks href="/admin_dashboard" icon={<ShieldLockIcon/>}>Admin</NavbarLinks>
              </div>}

            {user && <div className="flex">
                <NavbarLinks href="/myAccount" icon={<UserIcon/>}>My Account</NavbarLinks>
              </div>}
          </PopoverContent>
        </Popover>
      </div>
      
    </nav>
  )
}