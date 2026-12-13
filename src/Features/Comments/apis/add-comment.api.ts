import axios from "axios";

export default async function addComment({
  formData,
  id,
}: {
  formData: FormData;
  id: string;
}) {
  const token = localStorage.getItem("userToken");
  if (!token) throw new Error("login first");
  const { data } = await axios.post(
    `https://route-posts.routemisr.com/posts/${id}/comments`,
    formData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
  return data;
}
