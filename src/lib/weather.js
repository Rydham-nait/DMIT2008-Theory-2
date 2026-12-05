function toTitleCase(text) {
  return text
    .toLowerCase()
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export function getWeatherLocationFromProfile(profile) {
  const customLocation = profile?.weather?.location?.trim();

  if (customLocation) {
    return customLocation;
  }

  const timeZone = profile?.timeZone?.zone;

  if (timeZone && timeZone.includes("/")) {
    const city = timeZone
      .split("/")
      .pop()
      .replace(/_/g, " ");

    if (city) {
      return city;
    }
  }

  const contactLocation = profile?.contacts?.location?.trim();

  return contactLocation || "Edmonton";
}

export async function getWeatherForProfile(
  profile,
  apiKey = process.env.OPENWEATHER_API_KEY
) {
  const location = getWeatherLocationFromProfile(profile);

  if (!apiKey) {
    return {
      location,
      error: "Weather API key is not configured.",
    };
  }

  try {
    const params = new URLSearchParams({
      q: location,
      appid: apiKey,
      units: "metric",
    });

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?${params}`
    );

    if (!response.ok) {
      throw new Error("Weather request failed.");
    }

    const data = await response.json();

    return {
      location: data.name || location,
      temperature: Math.round(data.main.temp),
      feelsLike: Math.round(data.main.feels_like),
      humidity: data.main.humidity,
      description: toTitleCase(
        data.weather[0].description
      ),
      icon: data.weather[0].icon,
      error: null,
    };
  } catch (error) {
    return {
      location,
      error: "Unable to retrieve weather information.",
    };
  }
}