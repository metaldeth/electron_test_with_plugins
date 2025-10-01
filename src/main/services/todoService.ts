import { randomUUID } from 'crypto';

export interface TodoItem {
  id: string;
  title: string;
  completed: boolean;
  createdAt: number;
}

class TodoService {
  private todos: TodoItem[] = [];

  list(): TodoItem[] {
    return [...this.todos];
  }

  create(title: string): TodoItem {
    const todo: TodoItem = {
      id: randomUUID(),
      title,
      completed: false,
      createdAt: Date.now()
    };
    this.todos = [todo, ...this.todos];
    return todo;
  }

  toggle(id: string): TodoItem | undefined {
    const todo = this.todos.find((item) => item.id === id);
    if (todo) {
      todo.completed = !todo.completed;
    }
    return todo;
  }

  delete(id: string): void {
    this.todos = this.todos.filter((item) => item.id !== id);
  }
}

export const todoService = new TodoService();