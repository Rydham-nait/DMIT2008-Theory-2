import { render, screen } from "@testing-library/react";
import WeatherCard from "./WeatherCard";

describe("WeatherCard", () => {
  it("displays weather information", () => {
    const weather = {
      location: "Edmonton",
      temperature: 12,
      feelsLike: 10,
      humidity: 65,
      description: "Clear Sky",
      icon: "01d",
      error: null,
    };

    render(<WeatherCard weather={weather} />);

    expect(screen.getByText("Edmonton")).toBeInTheDocument();
    expect(screen.getByText("12°C")).toBeInTheDocument();
    expect(screen.getByText("Clear Sky")).toBeInTheDocument();
  });

  it("displays an error message when weather is unavailable", () => {
    const weather = {
      location: "Edmonton",
      error: "Unable to retrieve weather information.",
    };

    render(<WeatherCard weather={weather} />);

    expect(
      screen.getByText("Unable to retrieve weather information.")
    ).toBeInTheDocument();
  });
});