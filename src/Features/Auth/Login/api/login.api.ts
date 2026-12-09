import axios from "axios";
import type { loginDataType } from "../Schema/loginSchema";


export default async function logIn(formData: loginDataType) {
    const {data} = await axios.post('https://route-posts.routemisr.com/users/signin', formData)

    return data
}
