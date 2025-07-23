
import axios from "axios";

export default async function blog({params}:any){

    const postId = params.blogid;

  //// const res =  await axios.get(`https://jsonplaceholder.typicode.com/posts/${postId}`)
  /// const data = res.data;


    return(
        <>
        <div>yoyoyoyooy{JSON.stringify(postId)}</div>
        
        </>
    )
} // blog ke aage kitne bhe do wo catch karlega like /2/3/1/2
//it will can /blogs/1/3/2/ like blog ke aage anything but not blogs