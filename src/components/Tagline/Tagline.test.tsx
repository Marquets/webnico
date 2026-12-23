import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Tagline } from "./Tagline";

describe("Tagline", () => {
  it("keeps the closing phrase readable outside the decorative curve", () => {
    render(<Tagline />);

    expect(screen.getByText(/amabilidad, calma y libertad/i, { selector: "p" })).toBeInTheDocument();
  });

  it("opens WhatsApp from the phone number", () => {
    render(<Tagline />);

    expect(screen.getByRole("link", { name: "+34 679 667 357" })).toHaveAttribute("href", "https://wa.me/34679667357");
  });
});
