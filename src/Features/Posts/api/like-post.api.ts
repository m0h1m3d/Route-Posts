import axios from "axios";
import type { Like } from "../interfaces/like-post.interface";

export async function likePost(id: string): Promise<Like> {
  const token = localStorage.getItem("userToken");
  if (!token) throw new Error("no token");

  const { data } = await axios.put(
    `${import.meta.env.VITE_API_URL}/posts/${id}/like`,null,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
  console.log(data);
  

  return data;
}
