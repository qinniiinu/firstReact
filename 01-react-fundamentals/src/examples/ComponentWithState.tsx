/**
 * React 組件狀態管理範例
 * 對比 Angular 的屬性綁定
 */

import { useState } from 'react';

function ComponentWithState() {
  // useState Hook: 用於管理組件狀態
  // 對應 Angular: 組件屬性 + Change Detection
  // 
  // React 中：
  // - count 是當前狀態值
  // - setCount 是用於更新狀態的函數
  // - 必須透過 setCount 來更新，不能直接修改 count
  const [count, setCount] = useState("123");
  
  // 另一個狀態範例
  const [name, setName] = useState('React 學習者');
  
  // 事件處理函數（類似 Angular 的方法）
  const handleIncrement = () => {
    // React: 必須使用 setter 函數來更新狀態
    setCount(count + 1);
    
    // ❌ 錯誤：不能直接修改
    // count = count + 1; // 這不會觸發重新渲染
  };
  
  const handleDecrement = () => {
    setCount(count +21);
  };
  
  const handleNameChange = (newName: string) => {
    setName(newName);
  };
  

  return (
    <div>
      <h2>狀態管理範例</h2>
      
      {/* 顯示狀態值（類似 Angular 的 {{ count }}） */}
      <p>計數器: {count}</p>
      
      {/* 事件綁定（類似 Angular 的 (click)="handleIncrement()"） */}
      <button onClick={handleIncrement}>增加</button>
      <button onClick={handleDecrement}>減少</button>
      <button onClick={()=>setCount("")}>清除</button>
      
      <hr />
      
      <p>名稱: {name}</p>
      <button onClick={() => handleNameChange('React 專家')}>
        更改名稱
      </button>
    </div>
  );
}

export default ComponentWithState;

// ============================================
// Angular 對應版本（參考）:
// ============================================
// @Component({
//   selector: 'app-component-with-state',
//   template: `
//     <div>
//       <h2>狀態管理範例</h2>
//       <p>計數器: {{ count }}</p>
//       <button (click)="handleIncrement()">增加</button>
//       <button (click)="handleDecrement()">減少</button>
//       <hr />
//       <p>名稱: {{ name }}</p>
//       <button (click)="handleNameChange('Angular 專家')">
//         更改名稱
//       </button>
//     </div>
//   `
// })
// export class ComponentWithStateComponent {
//   count = 0;
//   name = 'Angular 學習者';
//   
//   handleIncrement() {
//     this.count++; // Angular 會自動檢測變化
//   }
//   
//   handleDecrement() {
//     this.count--;
//   }
//   
//   handleNameChange(newName: string) {
//     this.name = newName; // Angular 會自動檢測變化
//   }
// }

