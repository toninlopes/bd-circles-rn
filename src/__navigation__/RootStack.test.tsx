import { render } from '@testing-library/react-native';
import { RootStack } from './RootStack';

let lastNavigatorProps: any = null;

jest.mock('@react-navigation/native-stack', () => {
  const React = require('react');
  const { View, Text } = require('react-native');
  return {
    createNativeStackNavigator: () => {
      const Navigator = (props: any) => {
        lastNavigatorProps = props;
        return React.createElement(View, null, props.children);
      };
      const Screen = ({ name }: { name: string }) => {
        return React.createElement(Text, null, name);
      };
      return { Navigator, Screen };
    },
  };
});


describe('RootStack', () => {
  beforeEach(() => {
    lastNavigatorProps = null;
  });

  test('renders correctly', () => {
    const { toJSON } = render(<RootStack />);
    expect(toJSON()).toMatchSnapshot();
  });

  test('renders Home and PostDetail screens', () => {
    const { getByText } = render(<RootStack />);
    expect(getByText('Home')).toBeTruthy();
    expect(getByText('PostDetails')).toBeTruthy();
  });

  test('passes screenOptions to Navigator', () => {
    render(<RootStack />);
    expect(lastNavigatorProps).toBeTruthy();
    expect(typeof lastNavigatorProps.screenOptions).toBe('object');
  });
});