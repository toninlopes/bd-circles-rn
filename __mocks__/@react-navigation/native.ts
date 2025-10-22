
module.exports = {
  ...jest.requireActual('@react-navigation/native'),
  useNavigation: jest.fn().mockReturnValue({
    navigate: jest.fn(),
    goBack: jest.fn(),
    canGoBack: jest.fn(),
    replace: jest.fn(),
    reset: jest.fn(),
    addListener: jest.fn(),
    removeListener: jest.fn(),
    dispatch: jest.fn(),
    pop: jest.fn(),
    popToTop: jest.fn(),
    getParent: jest.fn(() => ({
      setOptions: jest.fn(),
    })),
    getState: jest.fn(() => ({
      routes: [],
    })),
    setOptions: jest.fn(),
  }),
  useRoute: jest.fn().mockReturnValue({
    params: {},
  }),
};
