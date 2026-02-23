/**
 * Todo 項目組件
 * 對比 Angular 的列表項目組件
 */

import { useState, useRef, useEffect } from 'react';
import { Todo } from './types';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onEdit: (id: number, newText: string) => void;
}

function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const inputRef = useRef<HTMLInputElement>(null);
  
  // 編輯時自動聚焦
  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);
  
  const handleDoubleClick = () => {
    setIsEditing(true);
    setEditText(todo.text);
  };
  
  const handleSave = () => {
    if (editText.trim() && editText.trim() !== todo.text) {
      onEdit(todo.id, editText.trim());
    } else {
      setEditText(todo.text);
    }
    setIsEditing(false);
  };
  
  const handleCancel = () => {
    setEditText(todo.text);
    setIsEditing(false);
  };
  
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };
  
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        padding: '12px',
        borderBottom: '1px solid #eee',
        backgroundColor: todo.completed ? '#f8f9fa' : 'white',
        transition: 'background-color 0.2s'
      }}
    >
      {/* 完成狀態複選框 */}
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        style={{
          marginRight: '12px',
          width: '20px',
          height: '20px',
          cursor: 'pointer'
        }}
      />
      
      {/* 待辦事項文字或編輯輸入框 */}
      {isEditing ? (
        <input
          ref={inputRef}
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onBlur={handleSave}
          onKeyDown={handleKeyDown}
          style={{
            flex: 1,
            padding: '6px',
            fontSize: '16px',
            border: '2px solid #007bff',
            borderRadius: '4px'
          }}
          maxLength={100}
        />
      ) : (
        <span
          onDoubleClick={handleDoubleClick}
          style={{
            flex: 1,
            fontSize: '16px',
            textDecoration: todo.completed ? 'line-through' : 'none',
            color: todo.completed ? '#999' : '#333',
            cursor: 'text',
            userSelect: 'text'
          }}
        >
          {todo.text}
        </span>
      )}
      
      {/* 建立時間 */}
      {!isEditing && (
        <span
          style={{
            fontSize: '12px',
            color: '#999',
            marginRight: '12px'
          }}
        >
          {new Date(todo.createdAt).toLocaleDateString('zh-TW', {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })}
        </span>
      )}
      
      {/* 刪除按鈕 */}
      {!isEditing && (
        <button
          onClick={() => onDelete(todo.id)}
          style={{
            padding: '6px 12px',
            fontSize: '14px',
            backgroundColor: '#dc3545',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            transition: 'background-color 0.2s'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.backgroundColor = '#c82333';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.backgroundColor = '#dc3545';
          }}
        >
          刪除
        </button>
      )}
    </div>
  );
}

export default TodoItem;

// ============================================
// Angular 對應版本（參考）:
// ============================================
// @Component({
//   selector: 'app-todo-item',
//   template: `
//     <div [class.completed]="todo.completed">
//       <input
//         type="checkbox"
//         [checked]="todo.completed"
//         (change)="onToggle.emit(todo.id)"
//       />
//       <span
//         *ngIf="!isEditing"
//         (dblclick)="startEdit()"
//         [class.completed-text]="todo.completed"
//       >
//         {{ todo.text }}
//       </span>
//       <input
//         *ngIf="isEditing"
//         [(ngModel)]="editText"
//         (blur)="saveEdit()"
//         (keydown.enter)="saveEdit()"
//         (keydown.escape)="cancelEdit()"
//       />
//       <button (click)="onDelete.emit(todo.id)">刪除</button>
//     </div>
//   `
// })
// export class TodoItemComponent {
//   @Input() todo!: Todo;
//   @Output() onToggle = new EventEmitter<number>();
//   @Output() onDelete = new EventEmitter<number>();
//   
//   isEditing = false;
//   editText = '';
//   
//   startEdit() {
//     this.isEditing = true;
//     this.editText = this.todo.text;
//   }
//   
//   saveEdit() {
//     // 儲存邏輯
//     this.isEditing = false;
//   }
// }

