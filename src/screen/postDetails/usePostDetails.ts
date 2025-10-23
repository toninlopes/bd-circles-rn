import { useEffect, useState, useTransition } from "react";
import { Post } from "../posts/usePosts";
import { useRoute } from "@react-navigation/native";


const usePostDetails = () => {
  const { postId } = useRoute().params as { postId: number } || undefined;
  
  const [isPending, startTransition] = useTransition();

  const [post, setPost] = useState<Post>();
  const [error, setError] = useState<string | null>(null);

  const fetchPostDetails = async () => {
    try {
      const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`);

      if (!response.ok) {
        throw new Error(response.statusText);
      }

      const data = await response.json();
      setPost(data);
    } catch (er: Error | any) {
      setError(er.message);
    }
  }

  useEffect(() => {
    startTransition(async () => {
      await fetchPostDetails();
    });
  }, []);

  return {
    isPending,
    post,
    error,
    fetchPostDetails
  };
};

export default usePostDetails;