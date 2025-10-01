import { configureStore } from '@reduxjs/toolkit';
import todosReducer from '../features/todos/todosSlice';
import weatherReducer from '../features/weather/weatherSlice';
import fxRateReducer from '../features/fxRate/fxRateSlice';

export const store = configureStore({
  reducer: {
    todos: todosReducer,
    weather: weatherReducer,
    fxRate: fxRateReducer
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;