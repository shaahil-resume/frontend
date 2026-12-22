import { expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
import Home from "@/app/page";

test("home page shows my name and role", () => {
  render(<Home />);

  expect(
    screen.getByRole("heading", { level: 1, name: "Shaahil Abraham" }),
  ).toBeDefined();
  expect(screen.getByText("Senior Full Stack Engineer")).toBeDefined();
});
