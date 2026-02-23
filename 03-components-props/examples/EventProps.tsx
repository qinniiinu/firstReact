/**
 * React 事件 Props 範例
 * 對比 Angular 的 @Output() 和 EventEmitter
 */

import { useState } from 'react';

// 子組件：接收事件處理函數作為 prop
// Angular 對應: @Output() onClick = new EventEmitter<void>();
interface ButtonProps {
  label: string;
  onClick: () => void; // 事件處理函數 prop
  onDoubleClick?: () => void; // 可選的事件處理函數
}

function CustomButton({ label, onClick, onDoubleClick }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      onDoubleClick={onDoubleClick}
      style={{ padding: '10px 20px', margin: '5px' }}
    >
      {label}
    </button>
  );
}

// 另一個範例：傳遞資料給父組件
interface CounterProps {
  value: number;
  onIncrement: () => void;
  onDecrement: () => void;
  onReset: () => void;
}

function Counter({ value, onIncrement, onDecrement, onReset }: CounterProps) {
  return (
    <div style={{ border: '1px solid #ccc', padding: '15px', margin: '10px' }}>
      <h3>計數器: {value}</h3>
      <button onClick={onIncrement}>增加</button>
      <button onClick={onDecrement}>減少</button>
      <button onClick={onReset}>重置</button>
    </div>
  );
}

// 進階範例：傳遞參數的事件處理
interface ItemListProps {
  items: string[];
  onItemClick: (item: string, index: number) => void;
  onItemDelete: (index: number) => void;
}

function ItemList({ items, onItemClick, onItemDelete }: ItemListProps) {
  return (
    <ul>
      {items.map((item, index) => (
        <li key={index} style={{ margin: '5px' }}>
          <span
            onClick={() => onItemClick(item, index)}
            style={{ cursor: 'pointer', marginRight: '10px' }}
          >
            {item}
          </span>
          <button onClick={() => onItemDelete(index)}>刪除</button>
        </li>
      ))}
    </ul>
  );
}

// 父組件：管理狀態並處理子組件事件
function EventPropsExample() {
  // 父組件管理狀態
  const [count, setCount] = useState(0);
  const [items, setItems] = useState(['項目 1', '項目 2', '項目 3']);
  const [clickMessage, setClickMessage] = useState('');
  
  // 事件處理函數（類似 Angular 的方法）
  const handleButtonClick = () => {
    setClickMessage('按鈕被點擊了！');
    console.log('按鈕點擊事件');
  };
  
  const handleDoubleClick = () => {
    setClickMessage('按鈕被雙擊了！');
  };
  
  const handleIncrement = () => {
    setCount(count + 1);
  };
  
  const handleDecrement = () => {
    setCount(count - 1);
  };
  
  const handleReset = () => {
    setCount(0);
  };
  
  const handleItemClick = (item: string, index: number) => {
    setClickMessage(`點擊了項目: ${item} (索引: ${index})`);
  };
  
  const handleItemDelete = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };
  
  return (
    <div>
      <h2>事件 Props 範例</h2>
      
      {/* 基本事件處理 */}
      <section>
        <h3>基本事件處理</h3>
        <CustomButton
          label="點擊我"
          onClick={handleButtonClick}
          onDoubleClick={handleDoubleClick}
        />
        {clickMessage && <p>{clickMessage}</p>}
      </section>
      
      <hr />
      
      {/* 狀態管理範例 */}
      <section>
        <h3>透過事件更新父組件狀態</h3>
        <Counter
          value={count}
          onIncrement={handleIncrement}
          onDecrement={handleDecrement}
          onReset={handleReset}
        />
      </section>
      
      <hr />
      
      {/* 傳遞參數的事件處理 */}
      <section>
        <h3>傳遞參數的事件處理</h3>
        <ItemList
          items={items}
          onItemClick={handleItemClick}
          onItemDelete={handleItemDelete}
        />
      </section>
      
      <div style={{ marginTop: '20px', padding: '10px', background: '#f0f0f0' }}>
        <h3>說明：</h3>
        <ul>
          <li>子組件透過 props 接收事件處理函數</li>
          <li>父組件定義處理邏輯並傳遞給子組件</li>
          <li>事件處理函數可以接收參數</li>
          <li>這是 React 單向資料流的體現：事件向上流動</li>
        </ul>
      </div>
    </div>
  );
}

export default EventPropsExample;

// ============================================
// Angular 對應版本（參考）:
// ============================================
// // 子組件
// @Component({
//   selector: 'app-custom-button',
//   template: `
//     <button
//       (click)="onClick.emit()"
//       (dblclick)="onDoubleClick?.emit()"
//       style="padding: 10px 20px; margin: 5px"
//     >
//       {{ label }}
//     </button>
//   `
// })
// export class CustomButtonComponent {
//   @Input() label!: string;
//   @Output() onClick = new EventEmitter<void>();
//   @Output() onDoubleClick = new EventEmitter<void>();
// }
//
// @Component({
//   selector: 'app-counter',
//   template: `
//     <div style="border: 1px solid #ccc; padding: 15px; margin: 10px">
//       <h3>計數器: {{ value }}</h3>
//       <button (click)="onIncrement.emit()">增加</button>
//       <button (click)="onDecrement.emit()">減少</button>
//       <button (click)="onReset.emit()">重置</button>
//     </div>
//   `
// })
// export class CounterComponent {
//   @Input() value!: number;
//   @Output() onIncrement = new EventEmitter<void>();
//   @Output() onDecrement = new EventEmitter<void>();
//   @Output() onReset = new EventEmitter<void>();
// }
//
// // 父組件
// @Component({
//   selector: 'app-event-props',
//   template: `
//     <div>
//       <h2>事件 Output 範例</h2>
//       <app-custom-button
//         label="點擊我"
//         (onClick)="handleButtonClick()"
//         (onDoubleClick)="handleDoubleClick()"
//       ></app-custom-button>
//       <p *ngIf="clickMessage">{{ clickMessage }}</p>
//       
//       <app-counter
//         [value]="count"
//         (onIncrement)="handleIncrement()"
//         (onDecrement)="handleDecrement()"
//         (onReset)="handleReset()"
//       ></app-counter>
//     </div>
//   `
// })
// export class EventPropsComponent {
//   count = 0;
//   clickMessage = '';
//   
//   handleButtonClick() {
//     this.clickMessage = '按鈕被點擊了！';
//   }
//   
//   handleDoubleClick() {
//     this.clickMessage = '按鈕被雙擊了！';
//   }
//   
//   handleIncrement() {
//     this.count++;
//   }
//   
//   handleDecrement() {
//     this.count--;
//   }
//   
//   handleReset() {
//     this.count = 0;
//   }
// }

