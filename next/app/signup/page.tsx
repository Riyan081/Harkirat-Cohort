"use client";

import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
export default function Home() {
  const [userName, setuserName] = useState<string>("");
  const [password, setpassword] = useState<string>("");
  const router = useRouter();
  // if i change somthing incode and that part only get reloded not whole component called hot model reloding 
  return (
    <div className="h-screen w-screen flex items-center justify-center">
      <div className="h-90 w-80 border-2 rounded-2xl">
        
        <div className="flex justify-center items-center text-xl font-bold mt-3">
          Signup Page 
        </div>

        <div className="flex flex-col justify-center items-center gap-6">
          <input
            type="text"
            placeholder="UserName"
            className="border w-60 p-3 mt-10 border-l-gray-500 rounded-xl"
            onChange={(e) => {
              setuserName(e.target.value);
            }}
          ></input>

          <input
            type="password"
            placeholder="password"
            className=" border w-60 p-3 mt-2 border-l-gray-500 rounded-xl"
            onChange={(e) => {
              setpassword(e.target.value);
            }}
          ></input>

          <button
            className="flex items-center justify-center border-2 border-amber-50 p-2 rounded-xl w-30"
            onClick={async () => {
              console.log(userName);
              console.log(password);

              await axios.post("http://localhost:3000/api/v1/signup", {
                userName,
                password,
              });


            router.push("/signin");
            }}
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}
