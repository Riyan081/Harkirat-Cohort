"use client"
import axios from "axios";



export default  function signin(){
    return(
        <div>
            Signin Page
            
                <input type="text"  placeholder="Username" />
                <input type="password"  placeholder="Password" />
                <button type="submit"
                onClick ={async ()=>{
                 const res =  await  axios.post("http://localhost:3000/api/signin",{
                        username:"ren",
                        password:"1234"
                    }
                    )
                           //@ts-ignore
                    localStorage.setItem("token",res.data.token);
                }}>Sign In</button>
       
        
        
        </div>
    )
}