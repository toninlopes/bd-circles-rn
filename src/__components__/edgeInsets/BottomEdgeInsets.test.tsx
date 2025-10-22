import React from "react";
import { render } from "@testing-library/react-native";
import BottomEdgeInsets from "./BottomEdgeInsets";

describe("BottomEdgeInsets component", () => {

  test("it should render correctly", () => {
    const { toJSON } = render(<BottomEdgeInsets />);
    expect(toJSON()).toMatchSnapshot();
  });

});