const API_KEY = process.env.EXPO_PUBLIC_WEATHER_API_KEY

interface OpenWeatherResponse {
  main: {
    temp: number;
  };
  weather: Array<{
    description: string;
  }>;
}

export const weatherService = {
  async getWeatherByCity(city: string) {
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&lang=nl&appid=${API_KEY}`
      );

      if (!response.ok) {
        console.warn(`Weer niet gevonden voor: ${city} (Status: ${response.status})`);
        return null;
      }

      const data = await response.json() as OpenWeatherResponse;

      if (!data.main || !data.weather?.[0]) {
        return null;
      }

      return {
        temp: Math.round(data.main.temp),
        description: data.weather[0].description,
      };
    } catch (error) {
      console.error("Weather error:", error);
      return null;
    }
  }
};