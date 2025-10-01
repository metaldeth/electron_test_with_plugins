import type { EventChannel, InvokeChannel } from '@common/ipcChannels';

interface ElectronAPI {
  invoke<T = unknown, P = unknown>(channel: InvokeChannel, payload?: P): Promise<T>;
  send<P = unknown>(channel: InvokeChannel, payload?: P): void;
  on<T = unknown>(channel: EventChannel, listener: (payload: T) => void): () => void;
  once<T = unknown>(channel: EventChannel, listener: (payload: T) => void): void;
  removeListener(channel: EventChannel, listener: (...args: unknown[]) => void): void;
}

declare global {
  interface Window {
    electronAPI?: ElectronAPI;
  }

  interface WindowEventMap {
    'electron-api-ready': Event;
  }
}

export {};