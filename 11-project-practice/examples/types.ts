/**
 * Todo App 類型定義
 */

export interface Todo {
  id: number;
  text: string;
  completed: boolean;
  createdAt: Date;
}

export type FilterType = 'all' | 'active' | 'completed';

export interface TodoAppState {
  todos: Todo[];
  filter: FilterType;
}

