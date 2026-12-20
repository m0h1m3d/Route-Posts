import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import getPostDetails from "./Apis/postDetails-api";
import FeedItem from "../Feed/Components/FeedItem";
import { FaSpinner } from "react-icons/fa";

export default function PostDetails() {
  const { id } = useParams();
  const { data, isLoading } = useQuery({
    queryKey: ["postdetails", id],
    queryFn: () => getPostDetails(id!),
  });
  if(!data)return  
  
  return <div>
    {isLoading && <FaSpinner className="animate-spin"/>}
    <FeedItem post={data?.data?.post}/>
  </div>;
}
