export default function GetGreetingMessage(){
  
  const date = new Date(Date.now());
  const hour = date.getHours();

  if(hour >= 0 && hour < 12){
    return ("Good Morning")
  } 
  
  else if (hour >= 12 && hour < 17){
    return ("Good Afternoon")
  }

  else if (hour >= 17 && hour < 21){
    return ("Good Evening")
  }

  else if (hour >= 21 && hour <= 23){
    return ("Good Night")
  }
  
  return ("Hello")
}