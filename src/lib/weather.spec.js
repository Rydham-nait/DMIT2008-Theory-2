import { http, HttpResponse } from "msw";
import { server } from "@/test/msw/server";
import {
  getWeatherForProfile,
  getWeatherLocationFromProfile,
} from "./weather";

describe("getWeatherLocationFromProfile", () => {
  it("prefers weather.location when provided", () => {
    const profile = {
      weather: { location: "  Tokyo  " },
      timeZone: { zone: "America/Edmonton" },
      contacts: { location: "Italy" },
    };

    expect(getWeatherLocationFromProfile(profile)).toBe("Tokyo");
  });

  it("uses the city from the time zone", () => {
    const profile = {
      timeZone: { zone: "America/Los_Angeles" },
    };

    expect(getWeatherLocationFromProfile(profile)).toBe(
      "Los Angeles"
    );
  });

  it("falls back to the contact location", () => {
    const profile = {
      contacts: { location: "Rome" },
    };

    expect(getWeatherLocationFromProfile(profile)).toBe("Rome");
  });
});

describe("getWeatherForProfile", () => {
  const profile = {
    timeZone: { zone: "America/Edmonton" },
  };

  it("returns an error when the API key is missing", async () => {
    const result = await getWeatherForProfile(profile, "");

    expect(result.error).toBeTruthy();
  });

  it("returns weather information for Edmonton", async () => {
    server.use(
      http.get(
        "https://api.openweathermap.org/data/2.5/weather",
        () => {
          return HttpResponse.json({
            name: "Edmonton",
            main: {
              temp: 12,
              feels_like: 10,
              humidity: 65,
            },
            weather: [
              {
                description: "clear sky",
                icon: "01d",
              },
            ],
          });
        }
      )
    );

    const result = await getWeatherForProfile(
      profile,
      "test-api-key"
    );

    expect(result.location).toBe("Edmonton");
    expect(result.temperature).toBe(12);
    expect(result.description).toBe("Clear Sky");
  });

  it("handles a failed weather request", async () => {
    server.use(
      http.get(
        "https://api.openweathermap.org/data/2.5/weather",
        () => {
          return HttpResponse.json(
            { message: "Invalid API key" },
            { status: 401 }
          );
        }
      )
    );

    const result = await getWeatherForProfile(
      profile,
      "test-api-key"
    );

    expect(result.error).toBeTruthy();
  });
});