import Input from "../components/Input";
import { Button } from "../components/Button";
import { useRef } from "react";
import { Backend_Url } from "../../config";
import axios from "axios";
import { useNavigate } from "react-router-dom";
 const Signin =()=>{
     const userNameRef = useRef<HTMLInputElement>();
    const passwordRef = useRef<HTMLInputElement>();
    const navigate = useNavigate();
    async function  Signin(){
        const userName = userNameRef.current?.value;
        const Password = passwordRef.current?.value;
        const response = await axios.post(Backend_Url +"/api/v1/signin",{
                userName,
                Password
        })
        const jwt =  response.data.token;
        localStorage.setItem("token",jwt);
        //redirect to dashbord
        navigate("/dashboard");
    }


    return <div className="h-screen w-screen bg-gray-200 flex justify-center items-center">
        <div className="bg-white rounded-xl border min-w-48 p-4">
            <Input reference={userNameRef} placeholder="User Name"/>
            <Input reference={passwordRef} placeholder="Password"/>
            <div className="flex justify-center pt-4">
                <Button onClick={Signin} variant="primary" text="sign in" fullWidth={true} loading={false}/>
            </div>
            
        </div>
    </div>
}
export default Signin;