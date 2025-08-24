import type { ReactElement } from "react"

export default function SideBaritem({text,icon }:{
    text: string,
    icon:ReactElement
}){
    return <div className="flex text-gray-700 py-2 cursor-pointer pl-6 hover:bg-gray-200 rounded   ">
        <div className="pr-2">
            {icon}
        </div>
        <div className="">
            {text}
        </div>
        
    </div>
}