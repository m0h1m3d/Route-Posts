import { jwtDecode } from "jwt-decode";

type decodeToken ={
    user:string
}

export default function DecodeToken(){
    const token = localStorage.getItem('userToken');
    if(!token) return;
    const decoded: decodeToken = jwtDecode(token);

    return decoded.user
}