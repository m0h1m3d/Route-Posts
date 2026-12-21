import axios from "axios";

export async function markAllNotifRead(): Promise<any> {
  const token = localStorage.getItem("userToken");
  if (!token) throw new Error("no token");

  const { data } = await axios.patch(
    `${import.meta.env.VITE_API_URL}/notifications/read-all`,null,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
  

  return data;
}
