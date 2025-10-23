
import React from 'react';
import * as usePostDetails from './usePostDetails';
import PostDetails from './PostDetails';
import { render } from '@testing-library/react-native';


describe('PostDetails', () => {

  test('it should render the Activity Indicator while loading post details.', () => {
    jest.spyOn(usePostDetails, 'default').mockReturnValue({
      isPending: true,
      post: undefined,
      error: null,
    } as any);

    const { getByTestId, toJSON } = render(<PostDetails />);

    expect(getByTestId('activity-indicator')).toBeDefined();
    expect(toJSON()).toMatchSnapshot();
  });

  test('it should render the post details after fetching is complete.', () => {
    jest.spyOn(usePostDetails, 'default').mockReturnValue({
      isPending: false,
      post: { userId: 1, id: 9, title: 'Post 9', body: 'Body 9' },
      error: null,
    } as any);

    const { getByText, toJSON } = render(<PostDetails />);

    expect(getByText('Post 9')).toBeDefined();
    expect(getByText('Body 9')).toBeDefined();
    expect(toJSON()).toMatchSnapshot();
  });

  test('it should render an error message if fetching post details fails.', () => {
    jest.spyOn(usePostDetails, 'default').mockReturnValue({
      isPending: false,
      post: undefined,
      error: 'Internal Server Error',
    } as any);

    const { getByText, toJSON } = render(<PostDetails />);

    expect(getByText('Internal Server Error')).toBeDefined();
    expect(toJSON()).toMatchSnapshot();
  });

});