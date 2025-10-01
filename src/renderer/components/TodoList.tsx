import React from 'react';
import TodoItem from './TodoItem';
import { useAppSelector } from '../app/hooks';

const TodoList: React.FC = () => {
  const todos = useAppSelector((state) => state.todos.items);

  if (!todos.length) {
    return <div className="empty-state">Пока задач нет — самое время добавить первую!</div>;
  }

  return (
    <div className="todo-list">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  );
};

export default TodoList;