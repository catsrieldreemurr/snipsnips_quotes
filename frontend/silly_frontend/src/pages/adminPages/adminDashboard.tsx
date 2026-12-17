import AdminNavbar from "@/components/ui/adminNav";
import LoadingComponent from "@/components/ui/loadingComponent";
import { toast } from "@/components/ui/toast";
import Typography from "@/components/ui/typography";
import { useEffect, useState } from "react";

interface UserLookup{
  latestUser:LatestUser
  success: string
}

interface LatestUser{
  user_id: number
  userName: string
  role: string
  createdAt: string
}

export default function AdminDashboard(){
  const [hasFailed, setHasFailed] = useState({
    hasFailed: false,
    errorMessage: "", 
    errorCode: 200,
    hasFinished: false
  });

  const [results, setResults] = useState<UserLookup | null>(null)
  
  useEffect(() => {
    async function FetchData(){
      try{
        const res = await fetch("http://localhost:3000/api_v1/admin/latestUser", {
          credentials: "include"
        })
        
        const data = await res.json()
        
        if(!res.ok){
          setHasFailed({
            hasFailed: true,
            errorMessage: data.errorMesage,
            errorCode: 400,
            hasFinished: true
          })

          toast.add({
            title: "Something went wrong",
            description: hasFailed.errorMessage,
            type: "error"
          })
        } 
        
        else {
          setResults(data);

          setHasFailed({
            hasFailed: false, 
            errorMessage: "Success",
            errorCode: 200, 
            hasFinished: true
          })
        }
      } 

      catch(err){

        console.log(err);

        setHasFailed({
          hasFailed: true,
          errorMessage: "Something went wrong",
          errorCode: 500,
          hasFinished: true
        })
      } 
    }

    FetchData();
  }, [])

  const DateShorthand = new Date(results?.latestUser.createdAt || 0)

  return ( 
    <AdminNavbar>
      {hasFailed.hasFinished === false && <LoadingComponent/>}
      {hasFailed.hasFinished === true && <div className="bg-gray-500 p-5 rounded-xl text-center">
        <Typography variant="h2" isBold>Latest User:</Typography>        
        <Typography>Username: {results?.latestUser?.userName}</Typography>
        <Typography>Role: {results?.latestUser.role[0].toUpperCase()}{results?.latestUser.role.substring(1, results?.latestUser.role.length)}</Typography>
        <Typography>Created at: {DateShorthand.toUTCString().substring(4,25)}</Typography>
      </div>}


    </AdminNavbar>
  )
}