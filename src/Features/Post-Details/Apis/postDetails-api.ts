import axios from "axios";

export default async function getPostDetails(id:string):Promise<any>{  
  const token = localStorage.getItem("userToken");
  if (!token) throw new Error("no token");

  const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/posts/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
    console.log(data);
    
  return data;
}
