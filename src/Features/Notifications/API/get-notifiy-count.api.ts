import axios from "axios";
export interface Root {
  success: boolean
  message: string
  data: Data
}

export interface Data {
  unreadCount: number
}

export async function getNotificationCount(): Promise<Root> {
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
  // console.log(data);
  return data;
}
