
import axios from "axios";

export default async function blog({params}:{params:{postId : string}}){

    const postId = params.postId;

   const res =  await axios.get(`https://jsonplaceholder.typicode.com/posts/${postId}`)
   const data = res.data;


    return(
        <>
        <div>yoyoyoyooy{postId}</div>
        <div className="gap-5 ">
    title -{data.title}
    
    body - {data.body} 
        </div>
        </>
    )
}


 

