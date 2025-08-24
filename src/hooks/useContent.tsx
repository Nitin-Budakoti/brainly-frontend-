import axios from "axios";
import { Backend_Url } from "../../config";
import { useEffect, useState } from "react";

export  function useContent(){
    const [content,setContent] = useState([]);
         function refresh(){
         axios.get(`${Backend_Url}/api/v1/content`,{
            headers:{
                authorizartion:localStorage.getItem("token")
            }
         }).then((response)=>{
            setContent(response.data.content)
        })
    }
    useEffect(()=>{
        refresh();
        const inter = setInterval(()=>{refresh()},10000)
        return ()=>{
            clearInterval(inter)
        } 
    },[])
    return content;
}