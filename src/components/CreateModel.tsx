import { useRef, useState } from "react";
import CrossIcon from "../icons/CrossIcon";
import { Button } from "./Button";
import axios from "axios";
import { Backend_Url } from "../../config";
import Input from "./Input"
enum contenetType{
    youtube = "youtube",
    Twitter = "twitter"
}
//controlled compenent
export default function CreateModel({open,Onclose}:{open:boolean,onClose:any}){
    const titleRef= useRef<HTMLInputElement>();
    const linkRef = useRef<HTMLInputElement>();
    const [type,setType] = useState(contenetType.youtube);
   async function addContent(){
        const title = titleRef.current?.value;
        const link = linkRef.current?.value;
        await axios.post(Backend_Url +"/api/v1/content",{
            link,
            title,
            type
        },{
           headers:{
            "authorizartion":localStorage.getItem("token")
           }
        })
        Onclose();
    }
return (
  <div>
    {open && (
      <div className="fixed inset-0 flex justify-center items-center z-50">
        {/* Overlay */}
        <div className="absolute inset-0 bg-slate-900 opacity-70"></div>
        {/* Modal content */}
        <div className="relative flex flex-col justify-center items-center">
          <span className="bg-white p-4 rounded shadow-lg min-w-[320px]">
            <div className="flex justify-end cursor-pointer" onClick={Onclose}>
              <CrossIcon />
            </div>
            <div>
              <Input reference={titleRef} placeholder={"title"} />
              <Input reference={linkRef} placeholder="link" />
            </div>
            <h1 className="flex justify-center text-1xl">Type</h1>
            <div className="flex justify-center gap-2 p-2 ">
              <Button
                text="youtube"
                variant={type === contenetType.youtube ? "primary" : "secondary"}
                onClick={() => setType(contenetType.youtube)}
              />
              <Button
                text="twitter"
                variant={type === contenetType.Twitter ? "primary" : "secondary"}
                onClick={() => setType(contenetType.Twitter)}
              />
            </div>
            <div className="flex justify-center">
              <Button onClick={addContent} variant="primary" text="submit" />
            </div>
          </span>
        </div>
      </div>
    )}
  </div>
)

}
