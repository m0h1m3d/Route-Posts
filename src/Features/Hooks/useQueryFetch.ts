import { useQuery } from "@tanstack/react-query";
import type { FeedRes } from "../Feed/api/Interfaces/feed.interface";

export default function useQueryFetch(
  queryKey: string,
  queryFn: () => Promise<FeedRes>
) {
  return useQuery({
    queryKey: [queryKey],
    queryFn: queryFn,
  });
}