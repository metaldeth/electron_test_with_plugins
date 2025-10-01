import { IPC_EVENT_CHANNELS } from '@common/ipcChannels';
import type { ElectronPlugin, PluginTeardown } from './types';

interface WeatherPluginOptions {
  latitude: number;
  longitude: number;
  locationLabel: string;
  pollingIntervalMs?: number;
}

console.log('weatherPlugin')

export const createWeatherPlugin = (options: WeatherPluginOptions): ElectronPlugin => {
  const { latitude, longitude, locationLabel, pollingIntervalMs = 60_000 } = options;

  return {
    id: 'weather-current',
    description: 'Fetches current weather data from Open-Meteo.',
    async start(ctx): Promise<PluginTeardown> {
      let timer: NodeJS.Timeout | undefined;

      console.log('start')
      console.log('timer', timer)

      const fetchWeather = async () => {
        try {
          console.log('fetchWeather')

          const endpoint = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
          const response = await fetch(endpoint);
          if (!response.ok) {
            throw new Error(`Weather request failed with status ${response.status}`);
          }
          const data = await response.json();
          const current = data.current_weather ?? {};
          ctx.sendToRenderer(IPC_EVENT_CHANNELS.WEATHER_UPDATED, {
            location: locationLabel,
            temperatureC: current.temperature ?? null,
            windspeed: current.windspeed ?? null,
            weatherCode: current.weathercode ?? null,
            observedAt: current.time ?? new Date().toISOString(),
            source: 'open-meteo.com'
          });
        } catch (error) {
          ctx.logger('Failed to fetch weather', { error });
        }
      };

      await fetchWeather();
      timer = setInterval(fetchWeather, pollingIntervalMs);

      return () => {
        if (timer) {
          clearInterval(timer);
        }
      };
    }
  };
};