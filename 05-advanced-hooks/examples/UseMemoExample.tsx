/**
 * useMemo Hook 範例
 * 對比 Angular 的 Pure Pipe 或計算屬性
 */

import { useState, useMemo } from 'react';

// 模擬昂貴的計算函數
function expensiveCalculation(numbers: number[]): number {
  console.log('執行昂貴計算...');
  // 模擬耗時操作
  return numbers.reduce((sum, num) => {
    let result = sum;
    for (let i = 0; i < 1000000; i++) {
      result += num * 0.000001;
    }
    return result;
  }, 0);
}

function UseMemoExample() {
  const [numbers, setNumbers] = useState([1, 2, 3, 4, 5]);
  const [count, setCount] = useState(0);
  const [filter, setFilter] = useState('');
  
  // ❌ 沒有使用 useMemo：每次渲染都會重新計算
  const sumWithoutMemo = expensiveCalculation(numbers);
  
  // ✅ 使用 useMemo：只有 numbers 變化時才重新計算
  const sumWithMemo = useMemo(() => {
    return expensiveCalculation(numbers);
  }, [numbers]);
  
  // ✅ 過濾列表的 useMemo 範例
  const items = ['蘋果', '香蕉', '橘子', '葡萄', '西瓜'];
  const filteredItems = useMemo(() => {
    console.log('過濾列表...');
    return items.filter(item => item.includes(filter));
  }, [filter]);
  
  // ✅ 物件參考穩定性範例
  const configWithoutMemo = {
    theme: 'dark',
    language: 'zh-TW'
  };
  
  const configWithMemo = useMemo(() => ({
    theme: 'dark',
    language: 'zh-TW'
  }), []); // 參考保持穩定
  
  return (
    <div>
      <h2>useMemo Hook 範例</h2>
      
      <section>
        <h3>基本用法</h3>
        <p>計數器（不影響計算）: {count}</p>
        <button onClick={() => setCount(count + 1)}>增加計數</button>
        <p style={{ fontSize: '12px', color: 'gray' }}>
          打開控制台查看計算執行情況
        </p>
      </section>
      
      <hr />
      
      <section>
        <h3>昂貴計算的優化</h3>
        <p>數字陣列: [{numbers.join(', ')}]</p>
        <button onClick={() => setNumbers([...numbers, numbers.length + 1])}>
          新增數字
        </button>
        
        <div style={{ marginTop: '10px' }}>
          <p>沒有 useMemo 的結果: {sumWithoutMemo.toFixed(2)}</p>
          <p style={{ fontSize: '12px', color: 'orange' }}>
            ⚠️ 每次組件渲染都會重新計算（即使 numbers 沒變）
          </p>
        </div>
        
        <div style={{ marginTop: '10px' }}>
          <p>使用 useMemo 的結果: {sumWithMemo.toFixed(2)}</p>
          <p style={{ fontSize: '12px', color: 'green' }}>
            ✅ 只有 numbers 變化時才重新計算
          </p>
        </div>
        
        <p style={{ fontSize: '12px', color: 'blue', marginTop: '10px' }}>
          ℹ️ 嘗試點擊「增加計數」按鈕，觀察控制台輸出
        </p>
      </section>
      
      <hr />
      
      <section>
        <h3>列表過濾範例</h3>
        <input
          type="text"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="輸入過濾關鍵字"
        />
        <ul>
          {filteredItems.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
        <p style={{ fontSize: '12px', color: 'gray' }}>
          過濾結果被記憶化，只有 filter 變化時才重新計算
        </p>
      </section>
      
      <hr />
      
      <section>
        <h3>參考穩定性範例</h3>
        <p>
          沒有 useMemo 的 config 參考: {configWithoutMemo === configWithoutMemo ? '穩定' : '不穩定'}
        </p>
        <p style={{ fontSize: '12px', color: 'orange' }}>
          ⚠️ 每次渲染都會創建新物件（參考不同）
        </p>
        
        <p>
          使用 useMemo 的 config 參考: {configWithMemo === configWithMemo ? '穩定' : '不穩定'}
        </p>
        <p style={{ fontSize: '12px', color: 'green' }}>
          ✅ 參考保持穩定（適合作為其他 Hook 的依賴）
        </p>
      </section>
      
      <div style={{ marginTop: '20px', padding: '10px', background: '#f0f0f0' }}>
        <h3>useMemo 使用場景：</h3>
        <ul>
          <li><strong>昂貴的計算</strong>：避免每次渲染都重新計算</li>
          <li><strong>參考相等性</strong>：確保物件/陣列的參考穩定</li>
          <li><strong>作為其他 Hook 的依賴</strong>：避免不必要的重新執行</li>
        </ul>
        
        <h3>注意事項：</h3>
        <ul>
          <li>不要過度使用：簡單計算不需要 useMemo</li>
          <li>記憶化本身也有成本：需要權衡</li>
          <li>依賴陣列必須正確：遺漏依賴會導致錯誤的結果</li>
        </ul>
        
        <h3>與 Angular 的對應：</h3>
        <ul>
          <li>Pure Pipe：類似 useMemo，只有輸入變化時才重新計算</li>
          <li>計算屬性：在 Angular 中可以使用 getter，React 使用 useMemo</li>
        </ul>
      </div>
    </div>
  );
}

export default UseMemoExample;

// ============================================
// Angular 對應版本（參考）:
// ============================================
// // Pure Pipe（類似 useMemo）
// @Pipe({ name: 'expensive', pure: true })
// export class ExpensivePipe implements PipeTransform {
//   transform(numbers: number[]): number {
//     console.log('執行昂貴計算...');
//     return numbers.reduce((sum, num) => sum + num, 0);
//   }
// }
//
// // 使用
// @Component({
//   selector: 'app-example',
//   template: `{{ numbers | expensive }}`
// })
// export class ExampleComponent {
//   numbers = [1, 2, 3, 4, 5];
// }

