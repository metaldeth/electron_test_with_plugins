import React from 'react';
import { IPC_INVOKE_CHANNELS } from '@common/ipcChannels';
import type { TodoViewModel } from '../features/todos/todosSlice';
import { useElectronAPI } from '@renderer/app/hooks';

interface TodoItemProps {
  todo: TodoViewModel;
}

const TodoItem: React.FC<TodoItemProps> = ({ todo }) => {
  const electronAPI = useElectronAPI();

  const handleToggle = async () => {
    if (!electronAPI) {
      console.warn('electronAPI не готов – toggle проигнорирован.');
      return;
    }
    try {
      await electronAPI.invoke(IPC_INVOKE_CHANNELS.TODOS_TOGGLE, { id: todo.id });
    } catch (error) {
      console.error('Failed to toggle todo', error);
    }
  };

  const handleDelete = async () => {
    if (!electronAPI) {
      console.warn('electronAPI не готов – delete проигнорирован.');
      return;
    }
    try {
      await electronAPI.invoke(IPC_INVOKE_CHANNELS.TODOS_DELETE, { id: todo.id });
    } catch (error) {
      console.error('Failed to delete todo', error);
    }
  };

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-title">
        <strong>{todo.title}</strong>
        <div className="todo-meta">
          {new Date(todo.createdAt).toLocaleString('ru-RU')}
        </div>
      </div>
      <div className="todo-actions">
        <button className="toggle" type="button" onClick={handleToggle}>
          {todo.completed ? 'Вернуть' : 'Сделано'}
        </button>
        <button className="delete" type="button" onClick={handleDelete}>
          Удалить
        </button>
      </div>
    </div>
  );
};

export default TodoItem;