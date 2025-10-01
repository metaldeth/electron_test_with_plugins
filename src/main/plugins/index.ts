import type { ElectronPlugin } from './types';
import { createWeatherPlugin } from './weather-plugin';
import { createFxRatePlugin } from './fx-rate-plugin';

export const defaultPlugins: ElectronPlugin[] = [
  createWeatherPlugin({
    latitude: 55.7558,
    longitude: 37.6176,
    locationLabel: 'Moscow, RU',
    pollingIntervalMs: 60_000
  }),
  createFxRatePlugin({
    base: 'USD',
    quote: 'RUB',
    pollingIntervalMs: 120_000
  })
];