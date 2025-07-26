
import { getServerSession} from "next-auth";


export default async function Home(){
  const session = await getServerSession();
  /*
   const userprofile = await db.avatar.findone({
   where:{
   email:session.email;
}})



  */
 //{JSON.stringify(userprofile.name)}
   
  return(
    <div>
      
      {JSON.stringify(session)}
      </div>

  )
}