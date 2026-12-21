import axios from "axios";
import type { FeedRes } from "./Interfaces/feed.interface";

export async function getFeed():Promise<FeedRes>{
    const token = localStorage.getItem('userToken');
    if(!token)
        throw new Error("no token")

    const {data} = await axios.get(`${import.meta.env.VITE_API_URL}/posts`,{
        headers:{
            Authorization: `Bearer ${token}`
        }
    });
    // console.log(data);
    

    return data;
}