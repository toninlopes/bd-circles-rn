import { renderHook, waitFor } from '@testing-library/react-native';
import usePosts from './usePosts';
import { act } from 'react';
import { useNavigation } from '@react-navigation/native';


describe('usePosts', () => {

  test('It should initially render the usePosts hook, and return isPending while fetching.', async () => {
    const { result } = renderHook(() => usePosts());

    await waitFor(() => expect(result.current.isPending).toBe(true));
    await waitFor(() => expect(result.current.isPending).toBe(false));
  });

  test('it should fetch the posts successfully and return the posts data.', async () => {
    const { result } = renderHook(() => usePosts());

    await waitFor(() => expect(result.current.posts?.length).toBeGreaterThan(0));
  });

  test('it should navigate to PostDetail screen when a post is selected.', async () => {
    const { result } = renderHook(() => usePosts());

    await waitFor(() => expect(result.current.posts?.length).toBeGreaterThan(0));

    act(() => {
      result.current.onPressPost(result.current.posts[0]);
    });

    expect(useNavigation().navigate).toHaveBeenCalledTimes(1);
    expect(useNavigation().navigate).toHaveBeenCalledWith('PostDetails', { postId: result.current.posts[0].id });
  });

  test('it should fetch the posts successfully, but empty, and return an empty array.', async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        json: () => Promise.resolve([]),
      } as Response)
    ) as jest.Mock;

    const { result } = renderHook(() => usePosts());

    await waitFor(() => expect(result.current.isPending).toBe(true));
    await waitFor(() => expect(result.current.posts.length).toBe(0));
  });

  test('it should handle fetch status code 500 failure and return internal server error message.', async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: false,
        status: 500,
        statusText: 'Internal Server Error',
      } as Response)
    ) as jest.Mock;

    const { result } = renderHook(() => usePosts());

    await waitFor(() => expect(result.current.error).toBe('Internal Server Error'));
  });
});