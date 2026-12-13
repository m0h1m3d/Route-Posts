import axios from "axios";
import type { Profile } from "../profile.interface";

export default async function getProfile():Promise<Profile> {
  const token = localStorage.getItem("userToken");
  if (!token) throw new Error("no token");
  const { data } = await axios.get("https://route-posts.routemisr.com/users/profile-data", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return data;
}
