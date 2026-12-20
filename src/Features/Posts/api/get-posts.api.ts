import axios from "axios";
import type { FeedRes } from "../../Feed/api/Interfaces/feed.interface";

export async function getUserPosts(id:string):Promise<FeedRes>{
    const token = localStorage.getItem('userToken');
    if(!token)
        throw new Error("no token")

    const {data} = await axios.get(`https://route-posts.routemisr.com/users/${id}/posts`,{
        headers:{
            Authorization: `Bearer ${token}`
        }
    });

    return data;
}