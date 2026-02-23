/**
 * useState Hook 範例
 * 對比 Angular 的組件屬性
 */

import { useState } from 'react';

function UseStateExample() {
  // 基本狀態（類似 Angular 的組件屬性）
  // Angular: count = 0;
  // React: 必須使用 useState Hook
  const [count, setCount] = useState(0);
  
  // 字串狀態
  const [name, setName] = useState('React 學習者');
  
  // 布林狀態
  const [isVisible, setIsVisible] = useState(true);
  
  // 物件狀態
  const [user, setUser] = useState({ name: 'John', age: 30 });
  
  // 陣列狀態
  const [items, setItems] = useState<string[]>(['項目 1', '項目 2']);
  
  // 函數式更新（當新狀態依賴舊狀態時）
  const handleIncrement = () => {
    // ✅ 正確：使用函數式更新
    setCount(prevCount => prevCount + 1);
    
    // ❌ 錯誤：直接修改不會觸發重新渲染
    // count = count + 1;
  };
  
  // 物件狀態更新（必須創建新物件）
  const handleUpdateUser = () => {
    // ✅ 正確：使用展開運算子創建新物件
    setUser(prevUser => ({ ...prevUser, age: prevUser.age + 1 }));
    
    // ❌ 錯誤：直接修改物件屬性
    // user.age = user.age + 1;
  };
  
  // 陣列狀態更新
  const handleAddItem = () => {
    // ✅ 正確：創建新陣列
    setItems(prevItems => [...prevItems, `項目 ${prevItems.length + 1}`]);
    
    // ❌ 錯誤：直接修改陣列
    // items.push('新項目');
  };
  
  const handleRemoveItem = (index: number) => {
    // ✅ 正確：使用 filter 創建新陣列
    setItems(prevItems => prevItems.filter((_, i) => i !== index));
  };
  
  return (
    <div>
      <h2>useState Hook 範例</h2>
      
      {/* 基本狀態 */}
      <section>
        <h3>基本狀態</h3>
        <p>計數器: {count}</p>
        <button onClick={handleIncrement}>增加</button>
        <button onClick={() => setCount(count - 1)}>減少</button>
        <button onClick={() => setCount(0)}>重置</button>
      </section>
      
      <hr />
      
      {/* 字串狀態 */}
      <section>
        <h3>字串狀態</h3>
        <p>名稱: {name}</p>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="輸入名稱"
        />
      </section>
      
      <hr />
      
      {/* 布林狀態 */}
      <section>
        <h3>布林狀態</h3>
        <button onClick={() => setIsVisible(!isVisible)}>
          {isVisible ? '隱藏' : '顯示'}
        </button>
        {isVisible && <p>這是可見的內容</p>}
      </section>
      
      <hr />
      
      {/* 物件狀態 */}
      <section>
        <h3>物件狀態</h3>
        <p>使用者: {user.name}, 年齡: {user.age}</p>
        <button onClick={handleUpdateUser}>增加年齡</button>
        <button onClick={() => setUser({ ...user, name: 'Jane' })}>
          更改名稱
        </button>
      </section>
      
      <hr />
      
      {/* 陣列狀態 */}
      <section>
        <h3>陣列狀態</h3>
        <ul>
          {items.map((item, index) => (
            <li key={index}>
              {item}
              <button onClick={() => handleRemoveItem(index)}>刪除</button>
            </li>
          ))}
        </ul>
        <button onClick={handleAddItem}>新增項目</button>
      </section>
      
      <div style={{ marginTop: '20px', padding: '10px', background: '#f0f0f0' }}>
        <h3>重要概念：</h3>
        <ul>
          <li><strong>不可變性</strong>：React 狀態必須是不可變的，更新時要創建新物件/陣列</li>
          <li><strong>函數式更新</strong>：當新狀態依賴舊狀態時，使用函數式更新</li>
          <li><strong>批量更新</strong>：React 會批量處理多個狀態更新</li>
          <li><strong>觸發重新渲染</strong>：只有透過 setter 函數更新狀態才會觸發重新渲染</li>
        </ul>
      </div>
    </div>
  );
}

export default UseStateExample;

// ============================================
// Angular 對應版本（參考）:
// ============================================
// @Component({
//   selector: 'app-use-state',
//   template: `
//     <div>
//       <h2>組件屬性範例</h2>
//       
//       <section>
//         <h3>基本屬性</h3>
//         <p>計數器: {{ count }}</p>
//         <button (click)="count = count + 1">增加</button>
//         <button (click)="count = count - 1">減少</button>
//         <button (click)="count = 0">重置</button>
//       </section>
//       
//       <section>
//         <h3>字串屬性</h3>
//         <p>名稱: {{ name }}</p>
//         <input
//           type="text"
//           [(ngModel)]="name"
//           placeholder="輸入名稱"
//         />
//       </section>
//       
//       <section>
//         <h3>物件屬性</h3>
//         <p>使用者: {{ user.name }}, 年齡: {{ user.age }}</p>
//         <button (click)="user.age = user.age + 1">增加年齡</button>
//         <button (click)="user.name = 'Jane'">更改名稱</button>
//       </section>
//     </div>
//   `
// })
// export class UseStateComponent {
//   count = 0;
//   name = 'Angular 學習者';
//   user = { name: 'John', age: 30 };
//   
//   // Angular 可以直接修改屬性，Change Detection 會自動檢測變化
// }

