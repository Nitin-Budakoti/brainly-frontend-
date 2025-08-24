import { TwiteerIcon } from "../icons/TwiteerIcon";
import SideBaritem from "./SideBaritem";
import Youtubeicon from "../icons/Youtubeicon";
import Logo from "../icons/Logo";
export default function SideBar(){
return <div className="h-screen bg-white border-r w-72 fixed">
    <div className=" flex text-2xl pt-4 pl-4  ">
           
        <div className="flex font-bold justify-center pt-4 gap-2 item-center">
            <Logo/>
            Brainly
        </div>
    </div>
        <div className="pt-4">
        <SideBaritem text="twitter" icon={<TwiteerIcon/>}/>
        <SideBaritem text="youtube" icon={<Youtubeicon/>}/>
        </div>
</div>
}