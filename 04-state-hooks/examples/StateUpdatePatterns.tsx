/**
 * React 狀態更新模式範例
 * 展示正確和錯誤的狀態更新方式
 */

import { useState } from 'react';

function StateUpdatePatterns() {
  const [count, setCount] = useState(0);
  const [user, setUser] = useState({ name: 'John', age: 30, email: 'john@example.com' });
  const [items, setItems] = useState([1, 2, 3]);
  const [nested, setNested] = useState({
    level1: {
      level2: {
        value: 'deep value'
      }
    }
  });
  
  return (
    <div>
      <h2>狀態更新模式範例</h2>
      
      {/* 1. 基本更新 */}
      <section>
        <h3>1. 基本狀態更新</h3>
        <p>計數: {count}</p>
        <button onClick={() => setCount(count + 1)}>
          直接更新: count + 1
        </button>
        <button onClick={() => setCount(prev => prev + 1)}>
          函數式更新: prev => prev + 1
        </button>
        <p style={{ fontSize: '12px', color: 'gray' }}>
          兩種方式都可以，但函數式更新更安全（當更新依賴舊值時）
        </p>
      </section>
      
      <hr />
      
      {/* 2. 物件更新 */}
      <section>
        <h3>2. 物件狀態更新</h3>
        <p>使用者: {user.name}, {user.age} 歲, {user.email}</p>
        
        <div style={{ marginTop: '10px' }}>
          <button onClick={() => setUser({ ...user, age: user.age + 1 })}>
            ✅ 正確：更新單一屬性（展開運算子）
          </button>
        </div>
        
        <div style={{ marginTop: '10px' }}>
          <button onClick={() => setUser(prev => ({ ...prev, name: 'Jane' }))}>
            ✅ 正確：函數式更新物件
          </button>
        </div>
        
        <div style={{ marginTop: '10px', padding: '10px', background: '#ffe6e6' }}>
          <p style={{ margin: 0, fontSize: '12px' }}>
            ❌ 錯誤範例（不要這樣做）：
          </p>
          <code style={{ fontSize: '11px' }}>
            user.age = user.age + 1; // 不會觸發重新渲染
          </code>
        </div>
      </section>
      
      <hr />
      
      {/* 3. 陣列更新 */}
      <section>
        <h3>3. 陣列狀態更新</h3>
        <p>項目: [{items.join(', ')}]</p>
        
        <div style={{ marginTop: '10px' }}>
          <button onClick={() => setItems([...items, items.length + 1])}>
            ✅ 新增項目（展開運算子）
          </button>
        </div>
        
        <div style={{ marginTop: '10px' }}>
          <button onClick={() => setItems(items.filter((_, i) => i !== 0))}>
            ✅ 刪除第一個項目（filter）
          </button>
        </div>
        
        <div style={{ marginTop: '10px' }}>
          <button onClick={() => setItems(items.map((item, i) => i === 0 ? item * 2 : item))}>
            ✅ 更新第一個項目（map）
          </button>
        </div>
        
        <div style={{ marginTop: '10px', padding: '10px', background: '#ffe6e6' }}>
          <p style={{ margin: 0, fontSize: '12px' }}>
            ❌ 錯誤範例（不要這樣做）：
          </p>
          <code style={{ fontSize: '11px' }}>
            items.push(4); // 不會觸發重新渲染<br />
            items[0] = 999; // 不會觸發重新渲染
          </code>
        </div>
      </section>
      
      <hr />
      
      {/* 4. 巢狀物件更新 */}
      <section>
        <h3>4. 巢狀物件更新</h3>
        <p>深層值: {nested.level1.level2.value}</p>
        
        <button onClick={() => {
          setNested({
            ...nested,
            level1: {
              ...nested.level1,
              level2: {
                ...nested.level1.level2,
                value: '更新的深層值'
              }
            }
          });
        }}>
          ✅ 更新深層屬性（多層展開）
        </button>
        
        <p style={{ fontSize: '12px', color: 'gray', marginTop: '10px' }}>
          注意：深層更新需要每一層都展開，這很繁瑣。
          考慮使用 useImmer 或狀態管理庫來簡化。
        </p>
      </section>
      
      <hr />
      
      {/* 5. 批量更新 */}
      <section>
        <h3>5. 批量更新</h3>
        <p>React 會自動批量處理多個狀態更新</p>
        <button onClick={() => {
          setCount(count + 1);
          setUser({ ...user, age: user.age + 1 });
          // 這些更新會被批量處理，只觸發一次重新渲染
        }}>
          批量更新多個狀態
        </button>
      </section>
      
      <div style={{ marginTop: '20px', padding: '10px', background: '#e6f3ff' }}>
        <h3>狀態更新規則總結：</h3>
        <ol>
          <li><strong>不可變性</strong>：永遠創建新物件/陣列，不要直接修改</li>
          <li><strong>展開運算子</strong>：使用 <code>...</code> 來複製物件/陣列</li>
          <li><strong>函數式更新</strong>：當新狀態依賴舊狀態時，使用函數式更新</li>
          <li><strong>批量更新</strong>：React 會自動批量處理多個狀態更新</li>
          <li><strong>深層更新</strong>：需要每一層都展開，考慮使用工具庫簡化</li>
        </ol>
      </div>
    </div>
  );
}

export default StateUpdatePatterns;

