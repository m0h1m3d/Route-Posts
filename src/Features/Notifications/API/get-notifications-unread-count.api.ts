import axios from "axios";
import type { Count } from "../Interfaces/getNotificationsCount.interface";

export async function GetUnreadNotificationsCount(): Promise<Count> {
  const token = localStorage.getItem("userToken");
  if (!token) throw new Error("no token");

  const { data } = await axios.get(
    `${import.meta.env.VITE_API_URL}/notifications/unread-count`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
  

  return data;
}
