/**
 * useCallback Hook 範例
 * 對比 Angular 的函數處理方式
 */

import { useState, useCallback, memo } from 'react';

// 子組件：使用 memo 包裝以避免不必要的重新渲染
interface ChildProps {
  onClick: (id: number) => void;
  name: string;
}

const ChildComponent = memo(({ onClick, name }: ChildProps) => {
  console.log(`子組件 ${name} 渲染了`);
  
  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', margin: '5px' }}>
      <p>{name}</p>
      <button onClick={() => onClick(1)}>點擊我</button>
    </div>
  );
});

function UseCallbackExample() {
  const [count, setCount] = useState(0);
  const [items, setItems] = useState(['項目 1', '項目 2']);
  
  // ❌ 沒有使用 useCallback：每次渲染都會創建新函數
  const handleClickWithoutCallback = (id: number) => {
    console.log('點擊了項目:', id);
  };
  
  // ✅ 使用 useCallback：函數被記憶化，只有依賴變化時才重新創建
  const handleClickWithCallback = useCallback((id: number) => {
    console.log('點擊了項目:', id);
  }, []); // 空依賴陣列，函數永遠不會改變
  
  // ✅ 依賴 count 的 useCallback
  const handleClickWithDependency = useCallback((id: number) => {
    console.log('點擊了項目:', id, '當前計數:', count);
  }, [count]); // 當 count 變化時，函數會重新創建
  
  return (
    <div>
      <h2>useCallback Hook 範例</h2>
      
      <section>
        <h3>基本用法</h3>
        <p>計數器: {count}</p>
        <button onClick={() => setCount(count + 1)}>增加計數</button>
        <p style={{ fontSize: '12px', color: 'gray' }}>
          打開控制台查看組件渲染情況
        </p>
      </section>
      
      <hr />
      
      <section>
        <h3>沒有 useCallback（每次渲染都創建新函數）</h3>
        <ChildComponent
          onClick={handleClickWithoutCallback}
          name="沒有 useCallback"
        />
        <p style={{ fontSize: '12px', color: 'orange' }}>
          ⚠️ 每次父組件渲染時，子組件也會重新渲染（因為收到新的函數引用）
        </p>
      </section>
      
      <hr />
      
      <section>
        <h3>使用 useCallback（函數被記憶化）</h3>
        <ChildComponent
          onClick={handleClickWithCallback}
          name="使用 useCallback"
        />
        <p style={{ fontSize: '12px', color: 'green' }}>
          ✅ 父組件渲染時，子組件不會重新渲染（函數引用保持不變）
        </p>
      </section>
      
      <hr />
      
      <section>
        <h3>依賴變化的 useCallback</h3>
        <ChildComponent
          onClick={handleClickWithDependency}
          name="依賴 count 的 useCallback"
        />
        <p style={{ fontSize: '12px', color: 'blue' }}>
          ℹ️ 當 count 變化時，函數會重新創建，子組件會重新渲染
        </p>
      </section>
      
      <hr />
      
      <section>
        <h3>列表渲染範例</h3>
        <div>
          {items.map((item, index) => (
            <ChildComponent
              key={index}
              onClick={handleClickWithCallback}
              name={item}
            />
          ))}
        </div>
        <button onClick={() => setItems([...items, `項目 ${items.length + 1}`])}>
          新增項目
        </button>
      </section>
      
      <div style={{ marginTop: '20px', padding: '10px', background: '#f0f0f0' }}>
        <h3>useCallback 使用場景：</h3>
        <ul>
          <li><strong>傳遞給 memo 組件</strong>：避免子組件不必要的重新渲染</li>
          <li><strong>作為其他 Hook 的依賴</strong>：確保依賴穩定</li>
          <li><strong>事件處理器</strong>：當處理器作為 props 傳遞時</li>
        </ul>
        
        <h3>注意事項：</h3>
        <ul>
          <li>不要過度使用：簡單的函數不需要 useCallback</li>
          <li>依賴陣列必須正確：遺漏依賴會導致閉包問題</li>
          <li>記憶化本身也有成本：需要權衡</li>
        </ul>
      </div>
    </div>
  );
}

export default UseCallbackExample;

// ============================================
// Angular 對應說明:
// ============================================
// Angular 中，每次變更檢測時函數都會重新創建
// 但 Angular 的變更檢測策略（OnPush）可以優化這個問題
//
// @Component({
//   selector: 'app-child',
//   template: `<button (click)="onClick.emit(id)">點擊</button>`,
//   changeDetection: ChangeDetectionStrategy.OnPush
// })
// export class ChildComponent {
//   @Input() onClick!: EventEmitter<number>;
//   @Input() id!: number;
// }

