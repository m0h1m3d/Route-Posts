import axios from "axios";

export default async function addPost(formData:FormData){
    const token = localStorage.getItem('userToken');
    if(!token) throw new Error('login first')
    const {data} = await axios.post(`${import.meta.env.VITE_API_URL}/posts`,formData,{
        headers:{
            Authorization: `Bearer ${token}`
        }
    })
    return data
}