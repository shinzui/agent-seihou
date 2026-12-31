import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { Page, variants } from "./page";

const press = (key: string) => act(() => void fireEvent.keyDown(document.body, { key }));
const shown = () => screen.getByTestId("shown").textContent;
const parameter = () => new URLSearchParams(window.location.search).get("__variant");

afterEach(() => {
  cleanup();
  window.history.replaceState(null, "", "/");
});

test("the arrow keys step through the variants and write the URL parameter", () => {
  render(<Page />);
  expect(shown()).toBe("original");
  press("ArrowRight");
  expect(parameter()).toBe("table first");
  expect(shown()).toBe("table first");
  press("ArrowRight");
  expect(shown()).toBe("summary first");
  press("ArrowLeft");
  expect(shown()).toBe("table first");
});

test("H hides and shows the bar, and every variant is a named button", () => {
  render(<Page />);
  for (const name of variants) expect(screen.getByRole("button", { name })).toBeTruthy();
  press("h");
  expect(screen.queryByRole("group", { name: "Design variants" })).toBeNull();
  press("h");
  expect(screen.getByRole("group", { name: "Design variants" })).toBeTruthy();
});
