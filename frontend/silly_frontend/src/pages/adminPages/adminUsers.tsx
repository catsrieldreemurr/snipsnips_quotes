import AdminNavbar from "@/components/ui/adminNav";
import { Spinner } from "@/components/ui/spinner";
import Typography from "@/components/ui/typography";
import { CheckIcon, DeleteIcon } from "lucide-react";
import { useEffect, useState } from "react";

interface UsersType {
  user_id: number,
  userName: string, 
  role: string
}

export default function AdminUsersPage(){
  const [userList, setUserList] = useState<UsersType[]>([])
  const [hasFinished, setHasFinished] = useState({
    hasFailed: false,
    errorMessage: "Account Successfully Created!", 
    errorCode: 200,
    hasFinished: false
  })

  useEffect(() => {
    async function FetchUsers(){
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
    FetchUsers();
  }, [])
  return ( 
    <AdminNavbar>
      <Typography variant="h1" isDark isBold>User List</Typography>
      {hasFinished.hasFinished === true && <table className="mt-10">
        <thead>
          <tr>
            <th>ID:</th>
            <th>Username:</th>
            <th>Role:</th>
            <th>Actions:</th>
          </tr>
        </thead>
        <tbody>
          {userList.map((value, index) => {
            return(
              <tr key={index}>
                <td className="p-5 w-1/4">{value.user_id}</td>
                <td className="p-5 w-1/4">{value.userName}</td>
                <td className="p-5 w-1/4">{value.role}</td>
                <td className="p-5 w-1/4 flex flex-col justify-center items-center"><DeleteIcon className="text-red-900"/>, <CheckIcon className="text-green-600"/></td>
              </tr>
            )
          })}   
        </tbody>
      </table>}

      {hasFinished.hasFinished === false && <div className="flex justify-center items-center gap-5 text-2xl">
        <Spinner/>
        <Typography isDark>Loading...</Typography>  
      </div>}
    </AdminNavbar>
  )
}