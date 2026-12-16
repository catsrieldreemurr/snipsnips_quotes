import AdminNavbar from "@/components/ui/adminNav";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

// To do: Add Pagination

import { Spinner } from "@/components/ui/spinner";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "@/components/ui/toast";
import Typography from "@/components/ui/typography";
import { useAuth } from "@/contexts/AuthContext";
import { CheckIcon, DeleteIcon, EllipsisVerticalIcon, HammerIcon } from "lucide-react";
import { useEffect, useState } from "react";

interface UsersType {
  user_id: number,
  userName: string, 
  role: string
}

export default function AdminUsersPage(){

  const { user } = useAuth(); 

  const [userList, setUserList] = useState<UsersType[]>([])
  const [hasFinished, setHasFinished] = useState({
    hasFailed: false,
    errorMessage: "Placeholder", 
    errorCode: 200,
    hasFinished: false
  })

  const [deleteDialogIsOpen, setDeleteDialogIsOpen] = useState(false);
  const [deleteUserState, setDeleteUserState] = useState({
    username: "",
    userId: 0
  });

  useEffect(() => {
    async function FetchUsers(){
      try{
        const res = await fetch("http://localhost:3000/api_v1/admin/userList", {
          credentials: "include"
        });

        if(!res.ok){
          console.log("Something went horribly wrong again")

          setHasFinished({
            hasFailed: true,
            errorMessage: "Something went wrong in the Lookup process. Try again later.", 
            errorCode: 500,
            hasFinished: true
          })
        }

        else {
          const data = await res.json(); 
          setUserList(data.users)

          setHasFinished({
            hasFailed: false,
            errorMessage: "", 
            errorCode: 200,
            hasFinished: true
          })
        } 
      }
      catch(err){
        setHasFinished({
          hasFailed: true,
          errorMessage: "Failed to connect to the Database. " + err, 
          errorCode: 500,
          hasFinished: true
        })  
      }
    }
    FetchUsers();
  }, [])

  async function AdminActions(path:string, userId:number, actionName: string){
    const res = await fetch(`http://localhost:3000/api_v1/admin/${path}`, {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      credentials: "include",
      body: JSON.stringify({
        "userId": userId
      })
    })

    if(!res.ok){
      const data = await res.json();

      toast.add({
        title: "You can not perform this action.",
        description: data.errorMessage,
        type: "error"
      })
    } else {
      console.log(actionName);

      toast.add({
        title: "Success",
        description: "Successfully " + actionName + ".",
        type:"success"
      })

      await refreshUserList(res);
    }
  } 

  async function refreshUserList(res:Response){
    const userListRefesh = await fetch("http://localhost:3000/api_v1/admin/userList", {
      credentials: "include"
    });

    if(res.ok){
      const data = await userListRefesh.json(); 
      setUserList(data.users)

      setHasFinished({
        hasFailed: false,
        errorMessage: "", 
        errorCode: 200,
        hasFinished: true
      })
    }
  }

  async function VerifyUser(userId:number){
    AdminActions("verifyUser", userId, "Verified User")
  }

  async function PromoteUser(userId:number){
    AdminActions("promoteUser", userId, "Promoted User")
  }

  async function DeleteUser(userId:number){
    AdminActions("deleteUser", userId, "Deleted User")
  }

  return ( 
    <AdminNavbar>
      <Typography variant="h1" isDark isBold>User List</Typography>
      {(hasFinished.hasFinished === true && hasFinished.hasFailed === false) && <Table className="mt-10">
        <TableHeader>
          <TableRow className="font-bold text-xl">
            <TableHead className="sm:p-5 sm:w-1/4">ID:</TableHead>
            <TableHead className="sm:p-5 sm:w-1/4">Username:</TableHead>
            <TableHead className="sm:p-5 sm:w-1/4">Role:</TableHead>
            <TableHead className="sm:p-5 sm:w-1/4">Actions:</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {userList.map((value, index) => {
            return(
              <TableRow key={index}>
                <TableCell className="sm:p-5 sm:w-1/4">{value.user_id}</TableCell>
                <TableCell className="sm:p-5 sm:w-1/4">{`${value.userName} ${(value.userName === user?.name) ? "(You!)" : ""}`}</TableCell>
                <TableCell className="sm:p-5 sm:w-1/4">{value.role}</TableCell>
                <TableCell className="sm:p-5 sm:w-1/4">
                  <DropdownMenu>
                    <DropdownMenuTrigger render={<Button variant={"ghost"}> <EllipsisVerticalIcon/> </Button>}/>
                    <DropdownMenuContent className={"flex flex-col items-center m-5"}>
                      <DropdownMenuItem><Button variant={"ghost"} disabled={value.role === "admin"} onClick={() => {
                        VerifyUser(value.user_id)
                      }} ><CheckIcon/>{value.role === "unverified" ? "Verify User" : "Unverify User"}</Button></DropdownMenuItem>
                      <DropdownMenuItem><Button variant={"ghost"} onClick={() => {
                        PromoteUser(value.user_id)
                      }}><HammerIcon/>{value.role === "admin" ? "Demote User" : "Promote User"}</Button></DropdownMenuItem>
                      <DropdownMenuItem><Button variant={"ghost"} onClick={() => {
                        setDeleteUserState({
                          username: value.userName,
                          userId: value.user_id
                        });
                        setDeleteDialogIsOpen(true)
                      }}><DeleteIcon/>Delete User</Button></DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            )
          })}   
        </TableBody>
      </Table>}
      {hasFinished.hasFinished === false && <div className="flex justify-center items-center gap-5 text-2xl">
        <Spinner/>
        <Typography isDark>Loading...</Typography>  
      </div>}

      {(hasFinished.hasFinished === true && hasFinished.hasFailed) && <div className="bg-red-200 border-2 border-red-400 p-5">
        <Typography isDark>{hasFinished.errorMessage}</Typography> 
      </div>}

      <AlertDialog open={deleteDialogIsOpen} onOpenChange={setDeleteDialogIsOpen}>
        <AlertDialogTrigger render={<Button variant={"ghost"}/>}/>
        
        <AlertDialogContent>
          <AlertDialogHeader>Are you sure you want to Delete {deleteUserState.username}?</AlertDialogHeader>
          <AlertDialogDescription>This action cannot be undone, and is permanent. All quotes associated with this account will be deleted aswell.</AlertDialogDescription>

          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={()=> {
              setDeleteDialogIsOpen(false);

              DeleteUser(deleteUserState.userId)
            }}>Continue</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>

        
      </AlertDialog>
    </AdminNavbar>
  )
}