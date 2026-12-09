import axios from "axios";
import type { registerDataType } from "../Schema/registerSchema";

export async function signUp(formData: registerDataType) {
  const { data } = await axios.post(
    "https://route-posts.routemisr.com/users/signup",
    formData,
  );
  return data;
}
