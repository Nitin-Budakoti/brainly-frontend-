
import { Button } from '../components/Button'
import { PlusIcon } from '../icons/PlusIcon'
import { ShareIcon } from '../icons/ShareIcon'
import { Card } from '../components/Card'
import CreateModel from '../components/CreateModel'
import { useState } from 'react'
import SideBar from '../components/SideBar'
import { useContent } from '../hooks/useContent'
import axios from 'axios'
import { Backend_Url } from '../../config'

function DashBoard() {
const [modelOpen,setModelOpen] = useState(false);
const content = useContent();
  return (<div>
    <SideBar/>
    <div className='p-4 ml-72 min-h-screen bg-gray-100'>
    <CreateModel open ={modelOpen} Onclose={()=>{setModelOpen(false)}}/>
    <div className=' flex justify-end gap-4'>
      <Button onClick={()=>{setModelOpen(true)}} variant='primary' text='add content' StartIcon={<PlusIcon/>} />
    <Button onClick={async()=>{
      const response =  await axios.post(`${Backend_Url}/api/v1/brain/share`,{
        //@ts-ignore
          share:true
      },{
        headers:{
          authorizartion:localStorage.getItem("token")
        }
      });
        const url = `http://localhost:5173/share/${response.data.hash}`;
        alert(url);

    }} StartIcon={<ShareIcon/>} variant='secondary' text='share Brain' />
    </div>
    <div className='flex flex-wrap gap-4'>
      {content.map(({type,link,title})=><Card
      link ={link}
       type ={type} 
       title={title}/>)}
     
    </div>
   </div>
    </div>
      
   
       
    
  )
}

export default DashBoard;
