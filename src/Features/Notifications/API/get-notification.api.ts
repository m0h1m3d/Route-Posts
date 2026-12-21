import axios from "axios";
import type { NotifyRes } from "../Interfaces/notify-res.interface";

export async function getNotification(): Promise<NotifyRes> {
  const token = localStorage.getItem("userToken");
  if (!token) throw new Error("no token");

  const { data } = await axios.get(
    `${import.meta.env.VITE_API_URL}/notifications?unread=false&page=1&limit=10`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
//   console.log(data);
  return data;
}
