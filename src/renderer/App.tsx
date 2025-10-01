import React, { useEffect } from 'react';
import HomePage from './pages/HomePage';
import { useAppDispatch, useElectronAPI } from './app/hooks';
import { setTodos, type TodoViewModel } from './features/todos/todosSlice';
import { updateWeather, type WeatherPayload } from './features/weather/weatherSlice';
import { updateRate, type FxRatePayload } from './features/fxRate/fxRateSlice';
import { IPC_EVENT_CHANNELS, IPC_INVOKE_CHANNELS } from '@common/ipcChannels';

const App: React.FC = () => {
  const dispatch = useAppDispatch();
  const electronAPI = useElectronAPI();

  useEffect(() => {
    if (!electronAPI) {
      return;
    }

    const subscriptions = [
      electronAPI.on<TodoViewModel[]>(IPC_EVENT_CHANNELS.TODOS_UPDATED, (payload) =>
        dispatch(setTodos(payload))
      ),
      electronAPI.on<WeatherPayload>(IPC_EVENT_CHANNELS.WEATHER_UPDATED, (payload) =>
        dispatch(updateWeather(payload))
      ),
      electronAPI.on<FxRatePayload>(IPC_EVENT_CHANNELS.FX_RATE_UPDATED, (payload) =>
        dispatch(updateRate(payload))
      ),
    ];

    const loadTodos = async () => {
      try {
        const todos = await electronAPI.invoke<TodoViewModel[]>(IPC_INVOKE_CHANNELS.TODOS_LIST);
        dispatch(setTodos(todos));
      } catch (error) {
        console.error('Failed to load todos', error);
      }
    };

    void loadTodos();

    return () => {
      subscriptions.forEach((dispose) => dispose());
    };
  }, [dispatch, electronAPI]);

  return <HomePage />;
};

export default App;