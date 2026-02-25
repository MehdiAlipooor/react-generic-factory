import { useQuery } from "@tanstack/react-query";
import { fetchPosts } from "../services/post.service";

export const usePosts = (
  params: { offset?: string; limit?: number; search?: string } = {},
) => {
  return useQuery({
    queryKey: ["posts", params],
    queryFn: () => fetchPosts(params),
  });
};
