import { useState } from "react"
import Apilist from "../../apiinstance/Apilist"
import axiosInstance from "../../apiinstance/apiUrl"
import SuccessButton from "../components/SucessButton"
import { toast } from "react-toastify"
import ReactIcons from "../../ReactIcons"


const PasswordChange=()=>{

  const [otpscreen,setOtpScreen] = useState("otp")
  const [password,setPassword] = useState("")
  const [passwordseen,setPasswordSeen] = useState("password")
  const [confirmpassword,setConfirmPassword] = useState("")
  const [confirmpasswordseen,setConfirmPasswordSeen] = useState("password")

  const passwordseenChange=()=>{
        setPasswordSeen(passwordseen == "password" ? "text" : "password")
  }

  const confirmpasswordseenChange=()=>{
        setConfirmPasswordSeen(confirmpasswordseen == "password" ? "text" : "password")
  }


  const verifyOTP=async()=>{
         try {
            await axiosInstance.post(Apilist.getemailOTP,{})
         } catch (error) {
         }
  }

  const changePassword=async(e:any)=>{
    e.preventDefault()
    try {
        const trimmedPassword = password?.trim();
        const trimmedConfirmPassword = confirmpassword?.trim();

        if (!trimmedPassword || !trimmedConfirmPassword) {
            toast.error("Please enter password");
            return;
            }

        if (trimmedPassword !== trimmedConfirmPassword) {
            toast.error("Password does not match");
            return;
            }

        const payload = {
                password: trimmedPassword,
                confirmpassword: trimmedConfirmPassword,
                };

        const response = await axiosInstance.post(Apilist.adminpasswordchange,payload)
        console.log(response)
        if(response.status == 200){
            toast.success("Successfully Changed Password")
            setPassword("")
            setConfirmPassword("")
        }
        else{
            toast.error("Failed to Changed Password")
        }

    } catch (error) {
       toast.error("Something went wrong")
    }
  }



    return(
        <div className="w-full flex flex-col justify-center items-center">
            <div className="w-full flex flex-col justify-center items-center">
                 <div className="w-full flex flex-row justify-start gap-4 items-center text-sm">
                    <div>Change Your Password </div>
                   
                 </div>
                
                

                <form className="w-full grid grid-cols-4 gap-4 my-2" onSubmit={changePassword}>
                    <div className="col-span-1 h-10 relative">
                         <input type={passwordseen} placeholder="Enter password" value={password} onChange={(e)=>setPassword(e.target.value)} className="w-full h-full border text-sm border-gray-200 placeholder:text-sm pl-4 rounded-sm outline:border-gray-300 focus:outline-gray-400" /> 
                         
                         <div className="absolute top-1/2 -translate-y-1/2 right-4 cursor-pointer" onClick={passwordseenChange}>
                                {
                                    passwordseen =="password" ?  <ReactIcons.openeye /> : <ReactIcons.closeeye />
                                }
                            
                         </div>
                    </div>
                    <div className="col-span-1 h-10 relative">
                         <input type={confirmpasswordseen} placeholder="Enter confirm password" value={confirmpassword} onChange={(e)=>setConfirmPassword(e.target.value)} className="w-full h-full  border text-sm border-gray-200 placeholder:text-sm pl-4 rounded-sm focus:outline-gray-400" /> 
                         <div className="absolute top-1/2 -translate-y-1/2 right-4 cursor-pointer" onClick={confirmpasswordseenChange}>
                         {
                            confirmpasswordseen == "password" ?  <ReactIcons.openeye /> : <ReactIcons.closeeye />
                         }
                            
                         </div>
                    </div>
                    <button className="flex flex-row justify-start"> <SuccessButton buttonname="Change Password"/></button>
                </form>
                
                
            </div>
           
        </div>
    )
}

export default PasswordChange