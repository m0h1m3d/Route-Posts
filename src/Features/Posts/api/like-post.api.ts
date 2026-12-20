import axios from "axios";
import type { Like } from "../interfaces/like-post.interface";

export async function LikePost(id: string): Promise<Like> {
  const token = localStorage.getItem("userToken");
  if (!token) throw new Error("no token");

  const { data } = await axios.put(
    `https://route-posts.routemisr.com/posts/${id}/like`,null,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
  console.log(data);
  

  return data;
}
