import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders portfolio and portrait", () => {
  render(<App />);
  expect(screen.getByRole("heading", {level: 1})).toBeTruthy();
  expect(screen.getByRole("img", {name: "Chris Selwood"})).toBeTruthy();
});
