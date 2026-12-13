import axios from "axios";
import type { CommentRes } from "../Interfaces/comment-res.interface";

export default async function getComments(id: string): Promise<CommentRes> {
  const token = localStorage.getItem("userToken");
  if (!token) throw new Error("login first");
  const { data } = await axios.get(
    `https://route-posts.routemisr.com/posts/${id}/comments?page=1&limit=10`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  return data;
}
