import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface FxRatePayload {
  base: string;
  quote: string;
  rate: number | null;
  fetchedAt: string;
  source: string;
}

interface FxRateState {
  lastUpdate?: FxRatePayload;
}

const initialState: FxRateState = {};

const fxRateSlice = createSlice({
  name: 'fxRate',
  initialState,
  reducers: {
    updateRate(state, action: PayloadAction<FxRatePayload>) {
      state.lastUpdate = action.payload;
    }
  }
});

export const { updateRate } = fxRateSlice.actions;
export default fxRateSlice.reducer;