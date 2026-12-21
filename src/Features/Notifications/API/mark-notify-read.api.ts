import axios from "axios";

export async function markNotifyRead(id:string){
  const token = localStorage.getItem("userToken");
  if (!token) throw new Error("no token");

  const { data } = await axios.patch(
    `${import.meta.env.VITE_API_URL}/notifications/${id}/read`,null,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
  // console.log(data);
  return data;
}

export async function markAllRead(){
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
  // console.log(data);
  return data;
}
