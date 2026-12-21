import axios from "axios";
import type { FeedRes } from "../../Feed/api/Interfaces/feed.interface";

export async function getUserPosts(id:string):Promise<FeedRes>{
    const token = localStorage.getItem('userToken');
    if(!token)
        throw new Error("no token")

    const {data} = await axios.get(`${import.meta.env.VITE_API_URL}/users/${id}/posts`,{
        headers:{
            Authorization: `Bearer ${token}`
        }
    });

    return data;
}