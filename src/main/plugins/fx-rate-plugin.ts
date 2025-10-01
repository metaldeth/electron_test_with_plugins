import { IPC_EVENT_CHANNELS } from '@common/ipcChannels';
import type { ElectronPlugin, PluginTeardown } from './types';

interface FxRatePluginOptions {
  base: string;
  quote: string;
  pollingIntervalMs?: number;
}

export const createFxRatePlugin = (options: FxRatePluginOptions): ElectronPlugin => {
  const { base, quote, pollingIntervalMs = 120_000 } = options;

  return {
    id: 'fx-rate',
    description: 'Fetches FX rate via exchangerate.host',
    async start(ctx): Promise<PluginTeardown> {
      let timer: NodeJS.Timeout | undefined;

      const fetchRate = async () => {
        try {
          const endpoint = `https://api.exchangerate.host/latest?base=${encodeURIComponent(
            base
          )}&symbols=${encodeURIComponent(quote)}`;
          const response = await fetch(endpoint);
          if (!response.ok) {
            throw new Error(`FX rate request failed with status ${response.status}`);
          }
          const data = await response.json();
          const rate = data.rates?.[quote] ?? null;
          ctx.sendToRenderer(IPC_EVENT_CHANNELS.FX_RATE_UPDATED, {
            base,
            quote,
            rate,
            fetchedAt: new Date().toISOString(),
            source: 'exchangerate.host'
          });
        } catch (error) {
          ctx.logger('Failed to fetch FX rate', { error });
        }
      };

      await fetchRate();
      timer = setInterval(fetchRate, pollingIntervalMs);

      return () => {
        if (timer) {
          clearInterval(timer);
        }
      };
    }
  };
};