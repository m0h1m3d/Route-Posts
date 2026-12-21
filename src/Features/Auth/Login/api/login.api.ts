import axios from "axios";
import type { loginDataType } from "../Schema/loginSchema";


export default async function logIn(formData: loginDataType) {
    const {data} = await axios.post(`${import.meta.env.VITE_API_URL}/users/signin`, formData)

    return data
}
