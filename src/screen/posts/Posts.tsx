import React from 'react';
import Screen from '../../__components__/screen/Screen';
import usePosts from './usePosts';
import { ActivityIndicator, Pressable, ScrollView, Text, View } from 'react-native';
import Chevron from '../../__components__/chevron/Chevron';
import styles from './styles';
import Item from './components/Item';

const Posts = () => {

  const {isPending, posts, onPressPost, error} = usePosts();

  return (
    <Screen>
      <ScrollView>
        {isPending && (
          <ActivityIndicator
          size='large'
          testID='activity-indicator'
          />
        )}

        {!isPending && posts.length === 0 && (
          <View>
            <Text style={styles.header}>{error || 'No posts available.'}</Text>
          </View>
        )}

        {posts.map(post => (
          <View key={post.id}>
            <Item post={post} onPress={() => onPressPost(post)} testID={`post-item-${post.id}`} />
          </View>
        ))}
      </ScrollView>
    </Screen>
  );
};

export default Posts;