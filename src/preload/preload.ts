import { contextBridge, ipcRenderer } from 'electron';
import { IPC_EVENT_CHANNELS, IPC_INVOKE_CHANNELS } from '@common/ipcChannels';

const invokeWhitelist = new Set<string>(Object.values(IPC_INVOKE_CHANNELS));
const eventWhitelist = new Set<string>(Object.values(IPC_EVENT_CHANNELS));

type Listener = (payload: unknown) => void;

console.log('preload loaded')

contextBridge.exposeInMainWorld('electronAPI', {
  invoke<T = unknown>(channel: string, payload?: unknown): Promise<T> {
    if (!invokeWhitelist.has(channel)) {
      throw new Error(`Channel ${channel} is not allowed for invoke`);
    }
    return ipcRenderer.invoke(channel, payload);
  },
  send(channel: string, payload?: unknown): void {
    if (!invokeWhitelist.has(channel)) {
      throw new Error(`Channel ${channel} is not allowed for send`);
    }
    ipcRenderer.send(channel, payload);
  },
  on<T = unknown>(channel: string, listener: (payload: T) => void): () => void {
    if (!eventWhitelist.has(channel)) {
      throw new Error(`Channel ${channel} is not allowed for on`);
    }
    const wrapped = (_event: Electron.IpcRendererEvent, data: T) => listener(data);
    ipcRenderer.on(channel, wrapped);
    return () => {
      ipcRenderer.removeListener(channel, wrapped as unknown as Listener);
    };
  },
  once<T = unknown>(channel: string, listener: (payload: T) => void): void {
    if (!eventWhitelist.has(channel)) {
      throw new Error(`Channel ${channel} is not allowed for once`);
    }
    ipcRenderer.once(channel, (_event, data: T) => listener(data));
  },
  removeListener(channel: string, listener: Listener): void {
    ipcRenderer.removeListener(channel, listener);
  }
});

contextBridge.exposeInMainWorld('electronAPI', { /* ... */ });

// Сообщаем рендереру, что API готов
process.once('loaded', () => {
  window.dispatchEvent(new Event('electron-api-ready'));
});