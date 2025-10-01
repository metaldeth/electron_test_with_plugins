import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface WeatherPayload {
  location: string;
  temperatureC: number | null;
  windspeed: number | null;
  weatherCode: number | null;
  observedAt: string;
  source: string;
}

interface WeatherState {
  lastUpdate?: WeatherPayload;
}

const initialState: WeatherState = {};

const weatherSlice = createSlice({
  name: 'weather',
  initialState,
  reducers: {
    updateWeather(state, action: PayloadAction<WeatherPayload>) {
      state.lastUpdate = action.payload;
    }
  }
});

export const { updateWeather } = weatherSlice.actions;
export default weatherSlice.reducer;