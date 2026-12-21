import axios from "axios";
import type { registerDataType } from "../Schema/registerSchema";

export async function signUp(formData: registerDataType) {
  const { data } = await axios.post(
    `${import.meta.env.VITE_API_URL}/users/signup`,
    formData,
  );
  return data;
}
