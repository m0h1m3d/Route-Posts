import axios from "axios";

export default async function getPostDetails(id:string):Promise<any>{  
  const token = localStorage.getItem("userToken");
  if (!token) throw new Error("no token");

  const { data } = await axios.get(`https://route-posts.routemisr.com/posts/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
    console.log(data);
    
  return data;
}
