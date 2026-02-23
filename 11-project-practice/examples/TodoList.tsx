/**
 * Todo 列表組件
 * 對比 Angular 的 *ngFor 列表渲染
 */

import { Todo, FilterType } from './types';
import TodoItem from './TodoItem';

interface TodoListProps {
  todos: Todo[];
  filter: FilterType;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onEdit: (id: number, newText: string) => void;
}

function TodoList({ todos, filter, onToggle, onDelete, onEdit }: TodoListProps) {
  // 根據篩選條件過濾待辦事項
  const filteredTodos = todos.filter(todo => {
    switch (filter) {
      case 'active':
        return !todo.completed;
      case 'completed':
        return todo.completed;
      default:
        return true;
    }
  });
  
  // 按建立時間排序（最新的在前）
  const sortedTodos = [...filteredTodos].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
  
  if (sortedTodos.length === 0) {
    return (
      <div style={{
        padding: '40px',
        textAlign: 'center',
        color: '#999',
        fontSize: '18px'
      }}>
        {filter === 'all' && '還沒有待辦事項，開始新增吧！'}
        {filter === 'active' && '沒有未完成的待辦事項'}
        {filter === 'completed' && '沒有已完成的待辦事項'}
      </div>
    );
  }
  
  return (
    <div style={{
      border: '1px solid #ddd',
      borderRadius: '8px',
      overflow: 'hidden',
      backgroundColor: 'white'
    }}>
      {sortedTodos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
}

export default TodoList;

// ============================================
// Angular 對應版本（參考）:
// ============================================
// @Component({
//   selector: 'app-todo-list',
//   template: `
//     <div *ngIf="filteredTodos.length === 0" class="empty-state">
//       <p>還沒有待辦事項</p>
//     </div>
//     <app-todo-item
//       *ngFor="let todo of filteredTodos; trackBy: trackByFn"
//       [todo]="todo"
//       (onToggle)="onToggle.emit($event)"
//       (onDelete)="onDelete.emit($event)"
//     ></app-todo-item>
//   `
// })
// export class TodoListComponent {
//   @Input() todos!: Todo[];
//   @Input() filter!: FilterType;
//   @Output() onToggle = new EventEmitter<number>();
//   @Output() onDelete = new EventEmitter<number>();
//   
//   get filteredTodos(): Todo[] {
//     return this.todos.filter(todo => {
//       switch (this.filter) {
//         case 'active':
//           return !todo.completed;
//         case 'completed':
//           return todo.completed;
//         default:
//           return true;
//       }
//     });
//   }
//   
//   trackByFn(index: number, item: Todo): number {
//     return item.id;
//   }
// }

