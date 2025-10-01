import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface TodoViewModel {
  id: string;
  title: string;
  completed: boolean;
  createdAt: number;
}

interface TodosState {
  items: TodoViewModel[];
}

const initialState: TodosState = {
  items: []
};

const todosSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    setTodos(state, action: PayloadAction<TodoViewModel[]>) {
      state.items = action.payload;
    }
  }
});

export const { setTodos } = todosSlice.actions;
export default todosSlice.reducer;