import React from "react";
import * as usePosts from "./usePosts";
import Posts from "./Posts";
import { fireEvent, render } from "@testing-library/react-native/build/pure";

describe('Posts Screen', () => {

  test('it should render the Activity Indicator while loading posts.', () => {
    jest.spyOn(usePosts, 'default').mockReturnValue({
      isPending: true,
      posts: [],
      onPressPost: jest.fn(),
      error: null,
    } as any);

    const { getByTestId, toJSON } = render(<Posts />);

    expect(getByTestId('activity-indicator')).toBeDefined();
    expect(toJSON()).toMatchSnapshot();
  });

  test('it should render the list of posts after fetching is complete.', () => {
    jest.spyOn(usePosts, 'default').mockReturnValue({
      isPending: false,
      posts: [
        { userId: 1, id: 1, title: 'Post 1', body: 'Body 1' },
        { userId: 1, id: 2, title: 'Post 2', body: 'Body 2' },
      ],
      onPressPost: jest.fn(),
      error: null,
    } as any);

    const { getByText, toJSON } = render(<Posts />);

    expect(getByText('Post 1')).toBeDefined();
    expect(getByText('Post 2')).toBeDefined();
    expect(toJSON()).toMatchSnapshot();
  });

  test('it should call onPressPost when a post is selected.', () => {
    const mockOnPressPost = jest.fn();
    jest.spyOn(usePosts, 'default').mockReturnValue({
      isPending: false,
      posts: [
        { userId: 1, id: 1, title: 'Post 1', body: 'Body 1' },
        { userId: 1, id: 2, title: 'Post 2', body: 'Body 2' },
        { userId: 1, id: 3, title: 'Post 3', body: 'Body 3' },
      ],
      onPressPost: mockOnPressPost,
      error: null,
    } as any);

    const { getByTestId } = render(<Posts />);

    const postItem = getByTestId('post-item-1');
    fireEvent.press(postItem);

    expect(mockOnPressPost).toHaveBeenCalledWith({ userId: 1, id: 1, title: 'Post 1', body: 'Body 1' });
  });
  
  test('it should render an empty message if no posts are available.', () => {
    jest.spyOn(usePosts, 'default').mockReturnValue({
      isPending: false,
      posts: [],
      onPressPost: jest.fn(),
      error: null,
    } as any);

    const { getByText, toJSON } = render(<Posts />);

    expect(getByText('No posts available.')).toBeDefined();
    expect(toJSON()).toMatchSnapshot();
  });

  test('it should render an Internal Server Error message if fetching posts fails with 500.', () => {
    jest.spyOn(usePosts, 'default').mockReturnValue({
      isPending: false,
      posts: [],
      onPressPost: jest.fn(),
      error: 'Internal Server Error',
    } as any);

    const { getByText, toJSON } = render(<Posts />);

    expect(getByText('Internal Server Error')).toBeDefined();
    expect(toJSON()).toMatchSnapshot();
  });

});