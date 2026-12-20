import { useQuery } from "@tanstack/react-query";
import DecodeToken from "../../Utilities/jwtDecode";
import { getUserPosts } from "./api/get-posts.api";
// import Feed from "../Feed/Feed";
import FeedItem from "../Feed/Components/FeedItem";

export default function MyPosts() {
  const { data } = useQuery({
    queryKey: ["myposts", DecodeToken()],
  queryFn: () => getUserPosts(DecodeToken()!),
  });

  return (
    <>
      {data?.data?.posts?.map((post) => (
        <FeedItem key={post._id} post={post}></FeedItem>
      ))}
    </>
  );
}
