import { useNavigation } from "@react-navigation/native";
import { useEffect, useState, useTransition } from "react";

export type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
}

const usePosts = () => {
  const [isPending, startTransition] = useTransition();

  const navigation = useNavigation<any>();
  const [posts, setPosts] = useState<Post[]>([]);
  const [error, setError] = useState<string | null>(null);


  const fetchPosts = async () => {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts');

      if (!response.ok) {
        throw new Error(response.statusText);
      }

      const data = await response.json();
      setPosts(data);
    } catch (er: Error | any) {
      setError(er.message);
    }
  };

  const onPressPost = (post: Post) => {
    navigation.navigate('PostDetails', { postId: post.id });
  };

  useEffect(() => {
    startTransition(async () => {
      await fetchPosts();
    })
  }, []);

  return {
    isPending,
    posts,
    onPressPost,
    error,
  }
};

export default usePosts;