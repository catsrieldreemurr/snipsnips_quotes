import { Button } from "@/components/ui/button";
import { Combobox, ComboboxContent, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import ScreenContainer from "@/components/ui/screenContainer";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/contexts/AuthContext"
import { useState } from "react";

export default function SubmitPage(){
  const { user } = useAuth();
  const [todaysDate, setTodaysDate] = useState(true)

  function now(value:string | null){
    const val = (value === "Yes" ? true : false)
    setTodaysDate(val);
 }

  console.log(user)
  return (
    <ScreenContainer>
      <div className="flex justify-center items-center">
        <form className="text-center text-white w-1/10">
          <Label htmlFor="username" className="p-5 text-center">Who is being quoted?</Label>
          <Input type="text" name="username" id="username" placeholder="Weaver's Math Professor" required={true}></Input>

          <Label htmlFor="quoteText" className="p-5">Quote Text</Label>
          <Textarea name="quoteText" id="quoteText" placeholder="'Whats the internet'?" required={true}></Textarea>

          <Label className="p-5">Use Today's Date?</Label>
          <Combobox defaultValue={"Yes"} onValueChange={now}>
            <ComboboxInput placeholder="Use Today's Date?" required={true}/>
            <ComboboxContent>
              <ComboboxList>
                <ComboboxItem key={0} value={"Yes"}>Yes</ComboboxItem>
                <ComboboxItem key={1} value={"No"}>No</ComboboxItem>
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
          
          {!todaysDate && <div>
            <Label htmlFor="username" className="p-5 text-center">Set Date </Label>
            <Input type="date" name="username" id="username" defaultValue={1000166400} required={true}></Input>
          </div>}

          <Button type="submit" className={"m-5"}>Submit</Button>
        </form>
      </div>
    </ScreenContainer>
  )
  
}