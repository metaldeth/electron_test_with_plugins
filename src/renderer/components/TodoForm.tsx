import React, { useState } from 'react';
import { IPC_INVOKE_CHANNELS } from '@common/ipcChannels';
import { useElectronAPI } from '@renderer/app/hooks';

const TodoForm: React.FC = () => {
  const electronAPI = useElectronAPI();

  const [title, setTitle] = useState('');

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) {
      return;
    }
    if (!electronAPI) {
      console.warn('electronAPI не готов – toggle проигнорирован.');
      return;
    }

    try {
      await electronAPI.invoke(IPC_INVOKE_CHANNELS.TODOS_CREATE, { title: trimmed });
      setTitle('');
    } catch (error) {
      console.error('Failed to create todo', error);
    }
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Что нужно сделать?"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />
      <button type="submit">Добавить</button>
    </form>
  );
};

export default TodoForm;