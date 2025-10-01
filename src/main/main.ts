import { app, BrowserWindow, ipcMain, shell } from 'electron';
import { join } from 'path';
import { defaultPlugins } from './plugins/index.js';
import { PluginManager } from './plugins/plugin-manager.js';
import { todoService } from './services/todoService.js';
import { IPC_EVENT_CHANNELS, IPC_INVOKE_CHANNELS } from '@common/ipcChannels';
import { existsSync } from 'fs';

process.env.ELECTRON_DISABLE_SECURITY_WARNINGS = 'true';

const pluginManager = new PluginManager();

// регистрируем плагины один раз при старте main-процесса
pluginManager.registerMany(defaultPlugins);

let mainWindow: BrowserWindow | null = null;

const isMac = process.platform === 'darwin';
const preloadPath = join(__dirname, '../preload/preload.mjs');

const createMainWindow = async () => {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    show: false,
    webPreferences: {
      preload: preloadPath,
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: false
    }
  });

  pluginManager.attachWindow(mainWindow);

  mainWindow.on('ready-to-show', () => {
    mainWindow?.show();
  });

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    void shell.openExternal(url);
    return { action: 'deny' };
  });

  let loadPromise: Promise<void>;
  if (process.env.ELECTRON_RENDERER_URL) {
    loadPromise = mainWindow.loadURL(process.env.ELECTRON_RENDERER_URL);
    mainWindow.webContents.openDevTools({ mode: 'detach' });
  } else {
    loadPromise = mainWindow.loadFile(join(__dirname, '../renderer/index.html'));
  }

  await loadPromise;

  // к этому моменту окно гарантированно прогружено
  await pluginManager.startAll();
  broadcastTodos();

  mainWindow.on('closed', () => {
    mainWindow = null;
    pluginManager.attachWindow(null);
  });
};

const broadcastTodos = () => {
  pluginManager.sendToRenderer(IPC_EVENT_CHANNELS.TODOS_UPDATED, todoService.list());
};

app.whenReady().then(async () => {
  await createMainWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      void createMainWindow();
    }
  });
});

app.on('before-quit', () => {
  void pluginManager.stopAll();
});

app.on('window-all-closed', () => {
  if (!isMac) {
    app.quit();
  }
});

ipcMain.handle(IPC_INVOKE_CHANNELS.TODOS_LIST, () => {
  return todoService.list();
});

ipcMain.handle(IPC_INVOKE_CHANNELS.TODOS_CREATE, (_event, payload: { title?: string }) => {
  const title = String(payload?.title ?? '').trim();
  if (title.length) {
    todoService.create(title);
    broadcastTodos();
  }
  return todoService.list();
});

ipcMain.handle(IPC_INVOKE_CHANNELS.TODOS_TOGGLE, (_event, payload: { id: string }) => {
  todoService.toggle(payload.id);
  broadcastTodos();
  return todoService.list();
});

ipcMain.handle(IPC_INVOKE_CHANNELS.TODOS_DELETE, (_event, payload: { id: string }) => {
  todoService.delete(payload.id);
  broadcastTodos();
  return todoService.list();
});
