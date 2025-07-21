"use client";
import { useEffect, useState } from "react";
import axios from "axios";

export default function Home() {
  const[data,setData] = useState();
  const[loading,setLoading] = useState(true);


  function getData(){
    axios.get("https://week-13-offline.kirattechnologies.workers.dev/api/v1/user/details")
    .then(response=>{
      setData(response.data);
      setLoading(false);
    })
  }

  useEffect(()=>{
    getData();
  },[])


  if(loading){
    return(
      <div>
        Loading;;;
      </div>
    )
  }
  return (
    <div >
     UserPage

     {data.name}
    </div>
  );
}
