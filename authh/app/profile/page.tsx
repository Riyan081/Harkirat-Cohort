

import axios from "axios";


export default async function Profle() {

    const res = await axios.get("http://localhost:3000/api/profile", {
        headers: {
            authorization: localStorage.getItem("token"),
        },
    });
    const profilemessage = res.data.message;
    
//   const [profilemessage, setProfileMessage] = useState("");
//   useEffect(() => {
//     const fetchProfile = async () => {
//       const res = await axios.get("http://localhost:3000/api/profile", {
//         headers: {
//           authorization: localStorage.getItem("token"),
//         },
//       });
//       setProfileMessage(res.data.message);
//     };
//     fetchProfile();
//   }, []);
  return <div>
    {profilemessage}
  </div>;
}
/// this will show local storage is not defined in server side rendering

