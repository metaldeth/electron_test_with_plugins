export const IPC_INVOKE_CHANNELS = {
  TODOS_LIST: 'todos:list',
  TODOS_CREATE: 'todos:create',
  TODOS_TOGGLE: 'todos:toggle',
  TODOS_DELETE: 'todos:delete'
} as const;

export const IPC_EVENT_CHANNELS = {
  TODOS_UPDATED: 'todos:updated',
  WEATHER_UPDATED: 'plugin:weather:updated',
  FX_RATE_UPDATED: 'plugin:fx-rate:updated'
} as const;

export type InvokeChannel = typeof IPC_INVOKE_CHANNELS[keyof typeof IPC_INVOKE_CHANNELS];
export type EventChannel = typeof IPC_EVENT_CHANNELS[keyof typeof IPC_EVENT_CHANNELS];