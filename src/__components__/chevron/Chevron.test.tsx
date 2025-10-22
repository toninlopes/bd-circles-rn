import React from "react";
import { render } from "@testing-library/react-native";
import Chevron from "./Chevron";

describe('Chevron Component', () => {

  test('it should render correctly', () => {
    const { toJSON } = render(<Chevron />);
    expect(toJSON()).toMatchSnapshot();
  });

});