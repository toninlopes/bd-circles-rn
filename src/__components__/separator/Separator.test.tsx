import React from "react";
import { render } from "@testing-library/react-native";
import Separator from "./Separator";

describe('Separator Component', () => {

  test('it should render correctly', () => {
    const { toJSON } = render(<Separator />);
    expect(toJSON()).toMatchSnapshot();
  });

});