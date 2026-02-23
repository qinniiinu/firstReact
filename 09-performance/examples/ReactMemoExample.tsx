/**
 * React.memo 優化範例
 * 對比 Angular 的 OnPush 策略
 */

import { useState, memo } from 'react';

// ============================================
// 沒有優化的組件（每次父組件渲染都會重新渲染）
// ============================================
function UnoptimizedChild({ name, count }: { name: string; count: number }) {
  console.log(`UnoptimizedChild 渲染: ${name}`);
  
  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', margin: '5px' }}>
      <p>{name}</p>
      <p>計數: {count}</p>
    </div>
  );
}

// ============================================
// 使用 React.memo 優化的組件
// 類似 Angular 的 OnPush 策略
// ============================================
const OptimizedChild = memo(({ name, count }: { name: string; count: number }) => {
  console.log(`OptimizedChild 渲染: ${name}`);
  
  return (
    <div style={{ border: '1px solid #green', padding: '10px', margin: '5px' }}>
      <p>{name}</p>
      <p>計數: {count}</p>
    </div>
  );
});

// ============================================
// 自定義比較函數的 memo
// ============================================
interface Data {
  id: number;
  value: string;
}

const CustomMemoChild = memo(
  ({ data }: { data: Data }) => {
    console.log(`CustomMemoChild 渲染: ${data.value}`);
    
    return (
      <div style={{ border: '1px solid blue', padding: '10px', margin: '5px' }}>
        <p>ID: {data.id}</p>
        <p>值: {data.value}</p>
      </div>
    );
  },
  // 自定義比較函數
  // 返回 true 表示 props 相等，跳過重新渲染
  (prevProps, nextProps) => {
    return prevProps.data.id === nextProps.data.id;
  }
);

// ============================================
// 主組件
// ============================================
function ReactMemoExample() {
  const [count, setCount] = useState(0);
  const [otherState, setOtherState] = useState('');
  const [data, setData] = useState<Data>({ id: 1, value: '初始值' });
  
  return (
    <div>
      <h2>React.memo 優化範例</h2>
      
      <div style={{ marginBottom: '20px' }}>
        <p>父組件計數: {count}</p>
        <p>其他狀態: {otherState}</p>
        <button onClick={() => setCount(count + 1)}>增加計數</button>
        <button onClick={() => setOtherState(otherState + 'x')}>更新其他狀態</button>
        <button onClick={() => setData({ ...data, value: data.value + '!' })}>
          更新資料值
        </button>
        <button onClick={() => setData({ ...data, id: data.id })}>
          更新資料 ID（不變）
        </button>
      </div>
      
      <div style={{ padding: '10px', background: '#fff3cd', marginBottom: '20px' }}>
        <p style={{ margin: 0, fontSize: '12px' }}>
          ⚠️ 打開控制台查看組件渲染情況
        </p>
        <p style={{ margin: '5px 0 0 0', fontSize: '12px' }}>
          點擊「增加計數」時，UnoptimizedChild 會重新渲染，但 OptimizedChild 不會（因為 props 沒變）
        </p>
      </div>
      
      <section>
        <h3>沒有優化的組件</h3>
        <UnoptimizedChild name="未優化組件" count={10} />
        <p style={{ fontSize: '12px', color: 'orange' }}>
          ⚠️ 每次父組件渲染都會重新渲染（即使 props 沒變）
        </p>
      </section>
      
      <hr />
      
      <section>
        <h3>使用 React.memo 優化的組件</h3>
        <OptimizedChild name="優化組件" count={10} />
        <p style={{ fontSize: '12px', color: 'green' }}>
          ✅ 只有 props 變化時才重新渲染
        </p>
      </section>
      
      <hr />
      
      <section>
        <h3>自定義比較函數的 memo</h3>
        <CustomMemoChild data={data} />
        <p style={{ fontSize: '12px', color: 'blue' }}>
          ℹ️ 只有 data.id 變化時才重新渲染（忽略 data.value 的變化）
        </p>
      </section>
      
      <div style={{ marginTop: '20px', padding: '10px', background: '#f0f0f0' }}>
        <h3>React.memo 使用場景：</h3>
        <ul>
          <li><strong>昂貴的組件</strong>：渲染成本高的組件</li>
          <li><strong>頻繁更新的父組件</strong>：父組件經常更新，但子組件 props 不變</li>
          <li><strong>列表項目</strong>：列表中的項目組件</li>
        </ul>
        
        <h3>注意事項：</h3>
        <ul>
          <li>不要過度使用：簡單組件不需要 memo</li>
          <li>memo 本身有成本：需要權衡</li>
          <li>確保 props 穩定：避免傳遞新創建的物件/函數</li>
        </ul>
        
        <h3>與 Angular 的對應：</h3>
        <ul>
          <li><code>ChangeDetectionStrategy.OnPush</code> → <code>React.memo</code></li>
          <li>Angular 自動檢測輸入變化 → React 需要手動使用 memo</li>
        </ul>
      </div>
    </div>
  );
}

export default ReactMemoExample;

// ============================================
// Angular 對應版本（參考）:
// ============================================
// @Component({
//   selector: 'app-child',
//   template: `<div>{{ name }} - {{ count }}</div>`,
//   changeDetection: ChangeDetectionStrategy.OnPush
// })
// export class ChildComponent {
//   @Input() name!: string;
//   @Input() count!: number;
// }
//
// // OnPush 策略：只有輸入變化時才檢查組件
// // 類似 React.memo 的效果

