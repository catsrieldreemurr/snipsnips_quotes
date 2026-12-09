import { Button } from "./button";

export default function LogoutButton(){
  async function CheckTokens(){
    const res = await fetch("http://localhost:3000/api_v1/auth/logout", 
    {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      credentials: "include"
    });

    if(!res.ok){
      return console.log("Something went wrong");
    }

    window.location.reload();
  }

  return (
    <div>
      <Button onClick={CheckTokens}>Logout</Button>
    </div> 
    
    
  )
}