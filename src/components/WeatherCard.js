export default function WeatherCard({ weather }) {
  return (
    <section className="rounded-lg border border-gray-700 p-5 h-full">
      <h2 className="text-xl font-bold mb-3">Weather</h2>

      {weather?.error ? (
        <p>{weather.error}</p>
      ) : weather ? (
        <div>
          <p className="font-semibold">
            {weather.location}
          </p>

          {weather.icon && (
            <img
              src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
              alt={weather.description}
              width={80}
              height={80}
            />
          )}

          <p className="text-3xl font-bold">
            {weather.temperature}°C
          </p>

          <p>{weather.description}</p>

          <p>Feels like: {weather.feelsLike}°C</p>

          <p>Humidity: {weather.humidity}%</p>
        </div>
      ) : (
        <p>Weather information is unavailable.</p>
      )}
    </section>
  );
}