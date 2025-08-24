import Input from "../components/Input";
import { Button } from "../components/Button";
import { useRef } from "react";
import { Backend_Url } from "../../config"
import axios from "axios";
import { useNavigate } from "react-router-dom";
 const Signup =()=>{
    const userNameRef = useRef<HTMLInputElement>();
    const passwordRef = useRef<HTMLInputElement>();
    const navigate = useNavigate();
    async function  Signup(){
        const userName = userNameRef.current?.value;
        const Password = passwordRef.current?.value;
        await axios.post(Backend_Url +"/api/v1/signup",{
                userName,
                Password
        })
        alert("you have signed up !");
        navigate("/signin");

    }
    return <div className="h-screen w-screen bg-gray-200 flex justify-center items-center">
        <div className="bg-white rounded-xl border min-w-48 p-4">
            <Input reference ={userNameRef} placeholder="User Name"/>
            <Input reference ={passwordRef} placeholder="Password"/>
            <div className="flex justify-center pt-4">
                <Button onClick={Signup} variant="primary" text="sign up" fullWidth={true} loading={false}/>
            </div>
            
        </div>
    </div>
}
export default Signup;