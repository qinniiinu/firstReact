/**
 * Todo 表單組件
 * 對比 Angular 的表單處理
 */

import { useState, FormEvent } from 'react';

interface TodoFormProps {
  onSubmit: (text: string) => void;
  placeholder?: string;
}

function TodoForm({ onSubmit, placeholder = '輸入待辦事項...' }: TodoFormProps) {
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // 驗證輸入
    if (!text.trim()) {
      setError('請輸入待辦事項');
      return;
    }
    
    if (text.trim().length > 100) {
      setError('待辦事項不能超過 100 個字元');
      return;
    }
    
    // 提交表單
    onSubmit(text);
    
    // 重置表單
    setText('');
    setError('');
  };
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setText(value);
    
    // 即時驗證
    if (error && value.trim()) {
      setError('');
    }
  };
  
  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
      <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
        <div style={{ flex: 1 }}>
          <input
            type="text"
            value={text}
            onChange={handleChange}
            placeholder={placeholder}
            style={{
              width: '100%',
              padding: '10px',
              fontSize: '16px',
              border: error ? '2px solid red' : '1px solid #ccc',
              borderRadius: '4px',
              boxSizing: 'border-box'
            }}
            maxLength={100}
          />
          {error && (
            <p style={{ color: 'red', fontSize: '12px', margin: '5px 0 0 0' }}>
              {error}
            </p>
          )}
          <p style={{ fontSize: '12px', color: '#666', margin: '5px 0 0 0' }}>
            {text.length}/100
          </p>
        </div>
        <button
          type="submit"
          style={{
            padding: '10px 20px',
            fontSize: '16px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            whiteSpace: 'nowrap'
          }}
        >
          新增
        </button>
      </div>
    </form>
  );
}

export default TodoForm;

// ============================================
// Angular 對應版本（參考）:
// ============================================
// @Component({
//   selector: 'app-todo-form',
//   template: `
//     <form [formGroup]="form" (ngSubmit)="onSubmit()">
//       <input
//         formControlName="text"
//         placeholder="輸入待辦事項..."
//         [class.error]="form.get('text')?.invalid && form.get('text')?.touched"
//       />
//       <div *ngIf="form.get('text')?.invalid && form.get('text')?.touched">
//         <p *ngIf="form.get('text')?.errors?.['required']">請輸入待辦事項</p>
//         <p *ngIf="form.get('text')?.errors?.['maxlength']">不能超過 100 個字元</p>
//       </div>
//       <button type="submit" [disabled]="form.invalid">新增</button>
//     </form>
//   `
// })
// export class TodoFormComponent {
//   form = this.fb.group({
//     text: ['', [Validators.required, Validators.maxLength(100)]]
//   });
//   
//   @Output() todoSubmit = new EventEmitter<string>();
//   
//   constructor(private fb: FormBuilder) {}
//   
//   onSubmit() {
//     if (this.form.valid) {
//       this.todoSubmit.emit(this.form.value.text);
//       this.form.reset();
//     }
//   }
// }

