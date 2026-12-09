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

    const json = await res.json();
    console.log(json);
    console.log(json.username);
    console.log(json.role)
  }

  return ( 
    <Button onClick={CheckTokens}>Logout</Button>
  )
}