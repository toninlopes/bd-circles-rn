import React from 'react';
import { Pressable, Text } from 'react-native';
import { Post } from '../usePosts';
import Chevron from '../../../__components__/chevron/Chevron';
import styles from './styles';

const Item = (
  { post, onPress, testID } :
  { post: Post; onPress: () => void, testID?: string },
) => {
  return (
    <Pressable style={styles.view} onPress={onPress} testID={testID}>
      <Text style={styles.title}>{post.title}</Text>
      <Chevron />
    </Pressable>
  );
};

export default Item;