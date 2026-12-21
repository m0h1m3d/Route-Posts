import axios from "axios";
import type { Profile } from "../profile.interface";

export default async function getProfile(id:string):Promise<Profile> {
  const token = localStorage.getItem("userToken");
  if (!token) throw new Error("no token");
  const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/users/${id}/profile`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return data;
}
