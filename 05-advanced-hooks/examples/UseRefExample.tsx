/**
 * useRef Hook 範例
 * 對比 Angular 的 @ViewChild 和 ElementRef
 */

import { useRef, useState, useEffect } from 'react';

function UseRefExample() {
  // 1. DOM 引用（類似 Angular 的 @ViewChild 或 ElementRef）
  const inputRef = useRef<HTMLInputElement>(null);
  const divRef = useRef<HTMLDivElement>(null);
  
  // 2. 保存可變值（不會觸發重新渲染）
  const renderCountRef = useRef(0);
  const previousCountRef = useRef<number | undefined>(undefined);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');
  
  // 使用 ref 追蹤渲染次數
  renderCountRef.current += 1;
  
  // 使用 ref 保存前一個值
  useEffect(() => {
    previousCountRef.current = count;
  });
  
  // DOM 操作範例
  const focusInput = () => {
    // 類似 Angular 的 this.inputRef.nativeElement.focus()
    inputRef.current?.focus();
  };
  
  const scrollToDiv = () => {
    divRef.current?.scrollIntoView({ behavior: 'smooth' });
  };
  
  const changeDivColor = () => {
    if (divRef.current) {
      divRef.current.style.backgroundColor = 
        divRef.current.style.backgroundColor === 'lightblue' 
          ? 'lightgreen' 
          : 'lightblue';
    }
  };
  
  // 使用 ref 保存計時器（不會觸發重新渲染）
  const startTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    
    timerRef.current = setInterval(() => {
      console.log('計時器執行中...', new Date().toLocaleTimeString());
    }, 1000);
  };
  
  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };
  
  // 清理計時器
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);
  
  return (
    <div>
      <h2>useRef Hook 範例</h2>
      
      {/* DOM 引用範例 */}
      <section>
        <h3>1. DOM 引用（類似 @ViewChild）</h3>
        <input
          ref={inputRef}
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="輸入名稱"
        />
        <button onClick={focusInput}>聚焦輸入框</button>
        <p style={{ fontSize: '12px', color: 'gray' }}>
          點擊按鈕會讓輸入框獲得焦點
        </p>
      </section>
      
      <hr />
      
      <section>
        <h3>2. DOM 操作範例</h3>
        <button onClick={scrollToDiv}>滾動到下方區塊</button>
        <button onClick={changeDivColor}>改變區塊顏色</button>
        
        <div style={{ height: '200px', overflow: 'auto', marginTop: '10px' }}>
          <div style={{ height: '300px', background: '#f0f0f0', padding: '20px' }}>
            <p>滾動區域內容...</p>
            <div
              ref={divRef}
              style={{
                background: 'lightblue',
                padding: '20px',
                marginTop: '100px',
                transition: 'background-color 0.3s'
              }}
            >
              <p>這是目標區塊（ref={divRef}）</p>
            </div>
          </div>
        </div>
      </section>
      
      <hr />
      
      {/* 保存可變值範例 */}
      <section>
        <h3>3. 保存可變值（不觸發重新渲染）</h3>
        <p>當前計數: {count}</p>
        <p>前一個計數: {previousCountRef.current ?? '無'}</p>
        <p>組件渲染次數: {renderCountRef.current}</p>
        <button onClick={() => setCount(count + 1)}>增加計數</button>
        
        <div style={{ marginTop: '10px', padding: '10px', background: '#fff3cd' }}>
          <p style={{ margin: 0, fontSize: '12px' }}>
            ℹ️ 注意：renderCountRef 的變化不會觸發重新渲染
          </p>
          <p style={{ margin: '5px 0 0 0', fontSize: '12px' }}>
            renderCountRef.current 的值會更新，但不會顯示在 UI 上
            （因為不會觸發重新渲染）
          </p>
        </div>
      </section>
      
      <hr />
      
      {/* 計時器範例 */}
      <section>
        <h3>4. 保存計時器引用</h3>
        <button onClick={startTimer}>開始計時器</button>
        <button onClick={stopTimer}>停止計時器</button>
        <p style={{ fontSize: '12px', color: 'gray' }}>
          打開控制台查看計時器輸出
        </p>
        <p style={{ fontSize: '12px', color: 'blue' }}>
          ℹ️ 計時器 ID 保存在 ref 中，不會觸發重新渲染
        </p>
      </section>
      
      <div style={{ marginTop: '20px', padding: '10px', background: '#f0f0f0' }}>
        <h3>useRef 使用場景：</h3>
        <ul>
          <li><strong>DOM 引用</strong>：獲取 DOM 元素進行操作</li>
          <li><strong>保存可變值</strong>：需要值但不觸發重新渲染</li>
          <li><strong>前一個值追蹤</strong>：保存前一個 props 或 state</li>
          <li><strong>計時器/訂閱 ID</strong>：保存需要清理的資源引用</li>
        </ul>
        
        <h3>與 useState 的區別：</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
          <thead>
            <tr style={{ background: '#ddd' }}>
              <th style={{ border: '1px solid #999', padding: '5px' }}>特性</th>
              <th style={{ border: '1px solid #999', padding: '5px' }}>useState</th>
              <th style={{ border: '1px solid #999', padding: '5px' }}>useRef</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ border: '1px solid #999', padding: '5px' }}>觸發重新渲染</td>
              <td style={{ border: '1px solid #999', padding: '5px' }}>✅ 是</td>
              <td style={{ border: '1px solid #999', padding: '5px' }}>❌ 否</td>
            </tr>
            <tr>
              <td style={{ border: '1px solid #999', padding: '5px' }}>可變值</td>
              <td style={{ border: '1px solid #999', padding: '5px' }}>❌ 不可變</td>
              <td style={{ border: '1px solid #999', padding: '5px' }}>✅ 可變</td>
            </tr>
            <tr>
              <td style={{ border: '1px solid #999', padding: '5px' }}>用途</td>
              <td style={{ border: '1px solid #999', padding: '5px' }}>狀態管理</td>
              <td style={{ border: '1px solid #999', padding: '5px' }}>DOM 引用、可變值</td>
            </tr>
          </tbody>
        </table>
        
        <h3>與 Angular 的對應：</h3>
        <ul>
          <li><code>@ViewChild</code> → <code>useRef</code>（DOM 引用）</li>
          <li><code>ElementRef</code> → <code>useRef</code>（元素引用）</li>
          <li>組件屬性 → <code>useRef</code>（保存可變值）</li>
        </ul>
      </div>
    </div>
  );
}

export default UseRefExample;

// ============================================
// Angular 對應版本（參考）:
// ============================================
// @Component({
//   selector: 'app-use-ref',
//   template: `
//     <input #inputRef type="text" [(ngModel)]="name" />
//     <button (click)="focusInput()">聚焦輸入框</button>
//   `
// })
// export class UseRefComponent {
//   @ViewChild('inputRef') inputRef!: ElementRef<HTMLInputElement>;
//   name = '';
//   
//   focusInput() {
//     this.inputRef.nativeElement.focus();
//   }
// }

