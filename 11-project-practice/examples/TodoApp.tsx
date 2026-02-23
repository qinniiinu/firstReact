/**
 * Todo App 主應用組件
 * 完整的 Todo 應用程式實作
 * 對比 Angular 版本
 */

import { useState } from 'react';
import { FilterType } from './types';
import useTodos from './hooks/useTodos';
import TodoForm from './TodoForm';
import TodoList from './TodoList';
import TodoFilter from './TodoFilter';

function TodoApp() {
  // 使用自定義 Hook 管理待辦事項
  const {
    todos,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
    toggleAll,
    stats
  } = useTodos();
  
  // 篩選狀態
  const [filter, setFilter] = useState<FilterType>('all');
  
  // 是否有待辦事項
  const hasTodos = todos.length > 0;
  const allCompleted = hasTodos && todos.every(todo => todo.completed);
  
  return (
    <div style={{
      maxWidth: '600px',
      margin: '40px auto',
      padding: '20px',
      fontFamily: 'Arial, sans-serif'
    }}>
      <header style={{ marginBottom: '30px', textAlign: 'center' }}>
        <h1 style={{ color: '#333', marginBottom: '10px' }}>
          📝 Todo App
        </h1>
        <p style={{ color: '#666', fontSize: '14px' }}>
          React 19 + TypeScript 實作
        </p>
      </header>
      
      {/* 表單組件 */}
      <TodoForm onSubmit={addTodo} />
      
      {/* 統計和操作 */}
      {hasTodos && (
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '15px',
          padding: '15px',
          background: '#f8f9fa',
          borderRadius: '4px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <input
              type="checkbox"
              checked={allCompleted}
              onChange={(e) => toggleAll(e.target.checked)}
              style={{ width: '20px', height: '20px', cursor: 'pointer' }}
            />
            <span style={{ fontSize: '14px', color: '#666' }}>
              {allCompleted ? '取消全選' : '全選'}
            </span>
          </div>
          
          {stats.completed > 0 && (
            <button
              onClick={clearCompleted}
              style={{
                padding: '6px 12px',
                fontSize: '14px',
                backgroundColor: '#6c757d',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              清除已完成 ({stats.completed})
            </button>
          )}
        </div>
      )}
      
      {/* 篩選組件 */}
      {hasTodos && (
        <TodoFilter
          filter={filter}
          onChange={setFilter}
          stats={stats}
        />
      )}
      
      {/* 列表組件 */}
      <TodoList
        todos={todos}
        filter={filter}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
        onEdit={editTodo}
      />
      
      {/* 頁腳資訊 */}
      {hasTodos && (
        <footer style={{
          marginTop: '30px',
          padding: '15px',
          textAlign: 'center',
          fontSize: '12px',
          color: '#999',
          borderTop: '1px solid #eee'
        }}>
          <p>
            總共 {stats.total} 項 | 
            未完成 {stats.active} 項 | 
            已完成 {stats.completed} 項
          </p>
          <p style={{ marginTop: '5px' }}>
            雙擊待辦事項可編輯 | 資料自動儲存到本地
          </p>
        </footer>
      )}
      
      {/* 功能說明 */}
      <div style={{
        marginTop: '40px',
        padding: '20px',
        background: '#e7f3ff',
        borderRadius: '8px',
        fontSize: '14px'
      }}>
        <h3 style={{ marginTop: 0 }}>功能說明：</h3>
        <ul style={{ marginBottom: 0, paddingLeft: '20px' }}>
          <li>✅ 新增待辦事項（支援表單驗證）</li>
          <li>✅ 標記完成/未完成</li>
          <li>✅ 雙擊編輯待辦事項</li>
          <li>✅ 刪除待辦事項</li>
          <li>✅ 篩選顯示（全部/未完成/已完成）</li>
          <li>✅ 全選/取消全選</li>
          <li>✅ 清除所有已完成項目</li>
          <li>✅ 資料自動儲存到 localStorage</li>
        </ul>
        
        <h3 style={{ marginTop: '20px' }}>技術要點：</h3>
        <ul style={{ marginBottom: 0, paddingLeft: '20px' }}>
          <li>React 19 函數式組件</li>
          <li>TypeScript 類型定義</li>
          <li>自定義 Hooks（useTodos、useLocalStorage）</li>
          <li>受控組件和表單驗證</li>
          <li>組件拆分和 Props 傳遞</li>
          <li>條件渲染和列表渲染</li>
          <li>本地儲存持久化</li>
        </ul>
      </div>
    </div>
  );
}

export default TodoApp;

// ============================================
// Angular 對應版本（參考）:
// ============================================
// @Component({
//   selector: 'app-root',
//   template: `
//     <div class="todo-app">
//       <header>
//         <h1>📝 Todo App</h1>
//         <p>Angular 實作</p>
//       </header>
//       
//       <app-todo-form (todoSubmit)="addTodo($event)"></app-todo-form>
//       
//       <div *ngIf="todos.length > 0" class="controls">
//         <label>
//           <input
//             type="checkbox"
//             [checked]="allCompleted"
//             (change)="toggleAll($event.target.checked)"
//           />
//           全選
//         </label>
//         <button *ngIf="completedCount > 0" (click)="clearCompleted()">
//           清除已完成
//         </button>
//       </div>
//       
//       <app-todo-filter
//         [currentFilter]="filter"
//         (onFilterChange)="filter = $event"
//       ></app-todo-filter>
//       
//       <app-todo-list
//         [todos]="todos"
//         [filter]="filter"
//         (onToggle)="toggleTodo($event)"
//         (onDelete)="deleteTodo($event)"
//       ></app-todo-list>
//     </div>
//   `
// })
// export class AppComponent {
//   todos: Todo[] = [];
//   filter: FilterType = 'all';
//   
//   constructor(private todoService: TodoService) {
//     this.todoService.todos$.subscribe(todos => {
//       this.todos = todos;
//     });
//   }
//   
//   addTodo(text: string) {
//     this.todoService.addTodo(text);
//   }
//   
//   toggleTodo(id: number) {
//     this.todoService.toggleTodo(id);
//   }
//   
//   deleteTodo(id: number) {
//     this.todoService.deleteTodo(id);
//   }
//   
//   get allCompleted(): boolean {
//     return this.todos.length > 0 && this.todos.every(t => t.completed);
//   }
//   
//   get completedCount(): number {
//     return this.todos.filter(t => t.completed).length;
//   }
//   
//   toggleAll(completed: boolean) {
//     this.todos.forEach(todo => {
//       if (todo.completed !== completed) {
//         this.toggleTodo(todo.id);
//       }
//     });
//   }
//   
//   clearCompleted() {
//     this.todos
//       .filter(t => t.completed)
//       .forEach(t => this.deleteTodo(t.id));
//   }
// }

