import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";

function ExampleComponent({ message }: { message: string }) {
  return <div data-testid="message">{message}</div>;
}

describe("Example Test Suite", () => {
  it("renders component with message", () => {
    render(<ExampleComponent message="Hello, World!" />);

    expect(screen.getByTestId("message")).toHaveTextContent("Hello, World!");
  });

  it("basic assertion works", () => {
    expect(1 + 1).toBe(2);
  });
});
