import type { ReactElement } from "react"

interface ButtonProps{
    variant : "primary"| "secondary",
    text: string,
    StartIcon?: ReactElement,
    onClick?: ()=>void,
     fullWidth?:boolean,
     loading?:boolean
}
const variantStyle ={
"primary": "bg-purple-600 text-white",
"secondary":"bg-purple-300 text-purple-600"
};
const defaultStyle ="px-4 py-2 rounded-md  font-light flex items-center"
export  function Button({variant,text,StartIcon,onClick,fullWidth,loading}:ButtonProps){
return <button onClick={onClick} className={`${variantStyle[variant]} ${defaultStyle} ${fullWidth ? " w-full flex justify-center items-center ": ""} ${loading? " opacity-45":" cursor-pointer"} `} disabled = {loading}>
    <div className="pr-2">
        {StartIcon}
    </div>
        {text}
   
     
</button>
}