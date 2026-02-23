/**
 * useEffect Hook 範例
 * 對比 Angular 的生命週期鉤子
 */

import { useState, useEffect } from 'react';

function UseEffectExample() {
  const [count, setCount] = useState(0);
  const [data, setData] = useState<string | null>(null);
  const [isOnline, setIsOnline] = useState(true);
  
  // 1. 每次渲染後執行（類似 ngDoCheck）
  // ⚠️ 注意：這會在每次渲染時執行，可能導致效能問題
  useEffect(() => {
    console.log('組件渲染了，當前 count:', count);
  });
  
  // 2. 只在掛載時執行一次（類似 ngOnInit）
  useEffect(() => {
    console.log('組件掛載了（只執行一次）');
    
    // 模擬資料獲取
    setTimeout(() => {
      setData('資料載入完成');
    }, 1000);
    
    // 清理函數（類似 ngOnDestroy）
    return () => {
      console.log('組件即將卸載，執行清理');
    };
  }, []); // 空依賴陣列表示只在掛載和卸載時執行
  
  // 3. 依賴變化時執行（類似 ngOnChanges）
  useEffect(() => {
    console.log('count 改變了:', count);
    
    // 可以在這裡執行副作用，例如 API 呼叫、DOM 操作等
    document.title = `計數器: ${count}`;
    
    // 清理函數：在下次執行前或組件卸載時執行
    return () => {
      console.log('清理 count 相關的副作用');
      document.title = 'React App';
    };
  }, [count]); // 依賴 count，當 count 變化時執行
  
  // 4. 模擬訂閱（類似 Angular 的訂閱管理）
  useEffect(() => {
    console.log('設定線上狀態監聽');
    
    // 模擬事件監聽
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    
    // 清理：移除事件監聽器
    return () => {
      console.log('移除線上狀態監聽');
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []); // 只在掛載時設定，卸載時清理
  
  // 5. 條件執行（根據狀態決定是否執行副作用）
  useEffect(() => {
    if (count > 5) {
      console.log('計數超過 5，執行特殊邏輯');
    }
  }, [count]);
  
  return (
    <div>
      <h2>useEffect Hook 範例</h2>
      
      <section>
        <h3>基本用法</h3>
        <p>計數器: {count}</p>
        <button onClick={() => setCount(count + 1)}>增加</button>
        <button onClick={() => setCount(count - 1)}>減少</button>
      </section>
      
      <hr />
      
      <section>
        <h3>資料載入（掛載時執行）</h3>
        {data ? <p>{data}</p> : <p>載入中...</p>}
      </section>
      
      <hr />
      
      <section>
        <h3>副作用清理</h3>
        <p>線上狀態: {isOnline ? '✅ 線上' : '❌ 離線'}</p>
        <p>（檢查瀏覽器控制台查看事件監聽器的設定和清理）</p>
      </section>
      
      <hr />
      
      <section>
        <h3>DOM 操作（更新 document.title）</h3>
        <p>查看瀏覽器標籤頁標題，會隨著計數器變化</p>
      </section>
      
      <div style={{ marginTop: '20px', padding: '10px', background: '#f0f0f0' }}>
        <h3>useEffect 使用場景：</h3>
        <ul>
          <li><strong>資料獲取</strong>：在組件掛載時從 API 獲取資料</li>
          <li><strong>訂閱管理</strong>：設定和清理事件監聽器、訂閱等</li>
          <li><strong>DOM 操作</strong>：手動操作 DOM 元素</li>
          <li><strong>計時器</strong>：設定和清理定時器</li>
          <li><strong>副作用清理</strong>：確保資源正確釋放</li>
        </ul>
        
        <h3>與 Angular 的對應：</h3>
        <ul>
          <li><code>useEffect(() => {}, [])</code> → <code>ngOnInit()</code></li>
          <li><code>useEffect(() => { return () => {} }, [])</code> → <code>ngOnDestroy()</code></li>
          <li><code>useEffect(() => {}, [prop])</code> → <code>ngOnChanges()</code></li>
          <li><code>useEffect(() => {})</code> → <code>ngDoCheck()</code></li>
        </ul>
      </div>
    </div>
  );
}

export default UseEffectExample;

// ============================================
// Angular 對應版本（參考）:
// ============================================
// @Component({
//   selector: 'app-use-effect',
//   template: `
//     <div>
//       <h2>生命週期鉤子範例</h2>
//       
//       <section>
//         <h3>基本用法</h3>
//         <p>計數器: {{ count }}</p>
//         <button (click)="count = count + 1">增加</button>
//       </section>
//       
//       <section>
//         <h3>資料載入</h3>
//         <p *ngIf="data">{{ data }}</p>
//         <p *ngIf="!data">載入中...</p>
//       </section>
//     </div>
//   `
// })
// export class UseEffectComponent implements OnInit, OnDestroy, OnChanges {
//   count = 0;
//   data: string | null = null;
//   
//   // 類似 useEffect(() => {}, [])
//   ngOnInit() {
//     console.log('組件初始化');
//     setTimeout(() => {
//       this.data = '資料載入完成';
//     }, 1000);
//   }
//   
//   // 類似 useEffect(() => {}, [count])
//   ngOnChanges(changes: SimpleChanges) {
//     if (changes['count']) {
//       console.log('count 改變了:', this.count);
//       document.title = `計數器: ${this.count}`;
//     }
//   }
//   
//   // 類似 useEffect(() => { return () => {} }, [])
//   ngOnDestroy() {
//     console.log('組件即將銷毀，執行清理');
//     document.title = 'Angular App';
//   }
// }

