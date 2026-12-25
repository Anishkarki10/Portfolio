import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App";

test("links to both client sites", () => {
  render(<App />);
  expect(screen.getByRole("link", { name: /visit supaautolink/i })).toHaveAttribute(
    "href",
    "https://www.supaautolink.com.np/"
  );
  expect(screen.getByRole("link", { name: /visit thenextproteinepal/i })).toBeInTheDocument();
});

test("the game finds a winner and can restart", () => {
  render(<App />);
  const cell = (row, column) =>
    screen.getByRole("button", { name: new RegExp(`row ${row}, column ${column}`, "i") });
  [[1, 1], [2, 1], [1, 2], [2, 2], [1, 3]].forEach(([r, c]) => fireEvent.click(cell(r, c)));
  expect(screen.getByText("O wins.")).toBeInTheDocument();
  fireEvent.click(cell(3, 3));
  expect(cell(3, 3)).toHaveTextContent("");
  fireEvent.click(screen.getByRole("button", { name: "Start again" }));
  expect(screen.getByText("O goes first.")).toBeInTheDocument();
});

test("switches between the earlier and current version", () => {
  render(<App />);
  fireEvent.click(screen.getAllByRole("button", { name: "Before" })[0]);
  expect(screen.getByText(/opened with a slogan/i)).toBeInTheDocument();
});
