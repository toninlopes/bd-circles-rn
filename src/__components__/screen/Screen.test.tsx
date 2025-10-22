import React from "react";
import { render } from "@testing-library/react-native";
import Screen from "./Screen";

describe("Screen component", () => {

  test("it should render correctly", () => {
    const { toJSON } = render(
      <Screen>
        <></>
      </Screen>
    );
    expect(toJSON()).toMatchSnapshot();
  });

});