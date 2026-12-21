import axios from "axios";

export async function GetNotifications(): Promise<Notification> {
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
  

  return data;
}
