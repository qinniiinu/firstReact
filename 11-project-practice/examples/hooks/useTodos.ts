/**
 * 自定義 Hook：待辦事項管理
 * 對比 Angular 的 Service
 */

import { useState, useCallback } from 'react';
import { Todo, FilterType } from '../types';
import useLocalStorage from './useLocalStorage';

function useTodos() {
  // 使用自定義 Hook 管理本地儲存
  const [todos, setTodos] = useLocalStorage<Todo[]>('todos', []);
  
  // 新增待辦事項
  const addTodo = useCallback((text: string) => {
    const newTodo: Todo = {
      id: Date.now(),
      text: text.trim(),
      completed: false,
      createdAt: new Date()
    };
    
    setTodos(prevTodos => [...prevTodos, newTodo]);
  }, [setTodos]);
  
  // 切換完成狀態
  const toggleTodo = useCallback((id: number) => {
    setTodos(prevTodos =>
      prevTodos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }, [setTodos]);
  
  // 刪除待辦事項
  const deleteTodo = useCallback((id: number) => {
    setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
  }, [setTodos]);
  
  // 編輯待辦事項
  const editTodo = useCallback((id: number, newText: string) => {
    setTodos(prevTodos =>
      prevTodos.map(todo =>
        todo.id === id ? { ...todo, text: newText.trim() } : todo
      )
    );
  }, [setTodos]);
  
  // 清除所有已完成的待辦事項
  const clearCompleted = useCallback(() => {
    setTodos(prevTodos => prevTodos.filter(todo => !todo.completed));
  }, [setTodos]);
  
  // 切換所有待辦事項的完成狀態
  const toggleAll = useCallback((completed: boolean) => {
    setTodos(prevTodos =>
      prevTodos.map(todo => ({ ...todo, completed }))
    );
  }, [setTodos]);
  
  // 統計資訊
  const stats = {
    total: todos.length,
    active: todos.filter(todo => !todo.completed).length,
    completed: todos.filter(todo => todo.completed).length
  };
  
  return {
    todos,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
    toggleAll,
    stats
  };
}

export default useTodos;

// ============================================
// Angular 對應版本（參考）:
// ============================================
// @Injectable({ providedIn: 'root' })
// export class TodoService {
//   private todosSubject = new BehaviorSubject<Todo[]>([]);
//   todos$ = this.todosSubject.asObservable();
//   
//   constructor(private localStorageService: LocalStorageService) {
//     this.loadTodos();
//   }
//   
//   addTodo(text: string): void {
//     const newTodo: Todo = {
//       id: Date.now(),
//       text: text.trim(),
//       completed: false,
//       createdAt: new Date()
//     };
//     
//     const todos = [...this.todosSubject.value, newTodo];
//     this.todosSubject.next(todos);
//     this.saveTodos(todos);
//   }
//   
//   toggleTodo(id: number): void {
//     const todos = this.todosSubject.value.map(todo =>
//       todo.id === id ? { ...todo, completed: !todo.completed } : todo
//     );
//     this.todosSubject.next(todos);
//     this.saveTodos(todos);
//   }
//   
//   // ... 其他方法
// }

