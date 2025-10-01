import type { BrowserWindow } from 'electron';
import type { ElectronPlugin, PluginTeardown } from './types';

interface RegisteredPlugin {
  plugin: ElectronPlugin;
  teardown?: PluginTeardown;
}

export class PluginManager {
  private window: BrowserWindow | null = null;
  private readonly registry = new Map<string, RegisteredPlugin>();
  private started = false;

  attachWindow(window: BrowserWindow | null): void {
    this.window = window;
  }

  registerMany(plugins: ElectronPlugin[]): void {
    plugins.forEach((plugin) => this.register(plugin));
  }

  register(plugin: ElectronPlugin): void {
    if (this.registry.has(plugin.id)) {
      throw new Error(`Plugin with id "${plugin.id}" already registered`);
    }
    this.registry.set(plugin.id, { plugin });
    if (this.started) {
      void this.startPlugin(plugin.id);
    }
  }

  async startAll(): Promise<void> {
    if (this.started) {
      return;
    }
    this.started = true;
    for (const pluginId of this.registry.keys()) {
      await this.startPlugin(pluginId);
    }
  }

  async stopAll(): Promise<void> {
    for (const [id, entry] of this.registry.entries()) {
      if (entry.teardown) {
        try {
          await entry.teardown();
        } catch (error) {
          this.log(id, 'Error during teardown', { error });
        }
        entry.teardown = undefined;
      }
    }
    this.started = false;
  }

  sendToRenderer(channel: string, payload: unknown): void {
    if (!this.window || this.window.isDestroyed()) {
      return;
    }
    this.window.webContents.send(channel, payload);
  }

  private async startPlugin(id: string): Promise<void> {
    const entry = this.registry.get(id);
    if (!entry) {
      return;
    }
    try {
      const teardown = await entry.plugin.start({
        sendToRenderer: (channel, payload) => this.sendToRenderer(channel, payload),
        logger: (message, meta) => this.log(id, message, meta)
      });
      entry.teardown = teardown ?? undefined;
      this.log(id, 'Started');
    } catch (error) {
      this.log(id, 'Failed to start', { error });
    }
  }

  private log(id: string, message: string, meta?: Record<string, unknown>): void {
    const namespace = `[plugin:${id}]`;
    if (meta && Object.keys(meta).length) {
      console.info(namespace, message, meta);
    } else {
      console.info(namespace, message);
    }
  }
}