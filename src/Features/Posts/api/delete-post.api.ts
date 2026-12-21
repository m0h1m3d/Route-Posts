import axios from "axios";
import type { FeedRes } from "../../Feed/api/Interfaces/feed.interface";

export default async function deletePost(id:string):Promise<FeedRes>{  
  const token = localStorage.getItem("userToken");
  if (!token) throw new Error("no token");

  const { data } = await axios.delete(`${import.meta.env.VITE_API_URL}/posts/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  
  return data;
}
