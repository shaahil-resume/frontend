import { afterEach, expect, test } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import MobileMenu from "@/components/layout/MobileMenu";

afterEach(cleanup);

test("the menu is closed at first", () => {
  render(<MobileMenu />);

  expect(screen.queryByRole("link", { name: "pitcher" })).toBeNull();
});

test("the menu button opens the links and close hides them", () => {
  render(<MobileMenu />);

  fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
  expect(screen.getByRole("link", { name: "pitcher" })).toBeDefined();

  fireEvent.click(screen.getByRole("button", { name: /close/i }));
  expect(screen.queryByRole("link", { name: "pitcher" })).toBeNull();
});
