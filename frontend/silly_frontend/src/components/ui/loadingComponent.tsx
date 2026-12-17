import { Spinner } from "./spinner";
import Typography from "./typography";

export default function LoadingComponent(){
  return ( 
    <div className="flex justify-center items-center gap-5 text-2xl">
      <Spinner/>
      <Typography isDark>Loading...</Typography>  
    </div>
  )
}