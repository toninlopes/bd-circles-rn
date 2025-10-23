import React from "react";
import { ActivityIndicator, Text } from "react-native";
import usePostDetails from "./usePostDetails";
import Screen from "../../__components__/screen/Screen";
import styles from "./styles";

const PostDetails = () => {
  const { isPending, post, error } = usePostDetails();

  return (
    <Screen>
      {isPending && (
        <ActivityIndicator size={"large"} testID="activity-indicator" />
      )}

      {!isPending && !!error && (
        <Text style={styles.error}>{error}</Text>
      )}

      {!!post?.title && (
        <Text style={styles.title}>{post.title}</Text>
      )}
      {!!post?.body && (
        <Text style={styles.body}>{post.body}</Text>
      )}
    </Screen>
  );
};

export default PostDetails;