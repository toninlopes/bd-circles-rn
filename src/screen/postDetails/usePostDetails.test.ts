import { renderHook, waitFor } from '@testing-library/react-native';
import usePostDetails from './usePostDetails';
import { useRoute } from '@react-navigation/native';

describe('usePostDetails', () => {

  const post = { id: 9, userId: 1, title: 'Post 9', body: 'Body 9' };

  beforeEach(() => {
    (useRoute as jest.Mock).mockReturnValue({
      params: { postId: post.id },
    });

    globalThis.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        status: 200,
        json: () => Promise.resolve(post),
      })
    ) as jest.Mock;
  });

  test('it should initially render the usePostDetails hook, and return isPending while fetching.', async () => {
    const { result } = renderHook(() => usePostDetails());

    await waitFor(() => expect(result.current.isPending).toBe(true));
    await waitFor(() => expect(result.current.isPending).toBe(false));
  });

  test('it should fetch the post details successfully and return the post data.', async () => {
    const { result } = renderHook(() => usePostDetails());

    await waitFor(() => expect(result.current.post).toBeDefined());
    await waitFor(() => expect(result.current.post?.id).toBe(9));
  });

  test('it should handle fetch failure and return an error message.', async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: false,
        status: 500,
        statusText: 'Internal Server Error',
      } as Response)
    ) as jest.Mock;

    const { result } = renderHook(() => usePostDetails());

    await waitFor(() => expect(result.current.error).toBe('Internal Server Error'));
  });

});