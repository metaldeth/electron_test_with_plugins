export type PluginTeardown = () => void | Promise<void>;

export interface PluginRuntimeContext {
  sendToRenderer: (channel: string, payload: unknown) => void;
  logger: (message: string, meta?: Record<string, unknown>) => void;
}

export interface ElectronPlugin {
  id: string;
  description: string;
  start: (
    context: PluginRuntimeContext
  ) => Promise<PluginTeardown | void> | PluginTeardown | void;
}