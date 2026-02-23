# 模組 9: 效能優化

## 學習目標

本模組將幫助你理解 React 的效能優化技巧，並透過與 Angular 的變更檢測策略對比來掌握 React 的優化方法。

## React vs Angular 效能優化

### 1. Angular 變更檢測

**Angular:**
- 預設策略：檢查所有組件
- OnPush 策略：只在輸入變化時檢查
- Change Detection 機制自動追蹤變化

**React:**
- 預設：狀態變化時重新渲染組件及其子組件
- 優化：使用 `React.memo`、`useMemo`、`useCallback` 等
- 需要手動優化

### 2. 優化策略對比

| Angular | React | 說明 |
|---------|-------|------|
| `ChangeDetectionStrategy.OnPush` | `React.memo` | 減少重新渲染 |
| Pure Pipe | `useMemo` | 記憶化計算 |
| `trackBy` | `key` prop | 列表優化 |
| Lazy Loading | `React.lazy` + `Suspense` | 代碼分割 |

## React.memo

### 基本用法

`React.memo` 用於記憶化組件，只有 props 變化時才重新渲染。

```typescript
import { memo } from 'react';

const ExpensiveComponent = memo(({ data }: { data: string }) => {
  // 昂貴的渲染邏輯
  return <div>{data}</div>;
});
```

### 自定義比較函數

```typescript
const Component = memo(
  ({ data }: { data: Data }) => <div>{data.value}</div>,
  (prevProps, nextProps) => {
    // 返回 true 表示 props 相等，跳過重新渲染
    return prevProps.data.id === nextProps.data.id;
  }
);
```

## useMemo 優化

### 昂貴計算

```typescript
const expensiveValue = useMemo(() => {
  return heavyCalculation(data);
}, [data]);
```

### 參考穩定性

```typescript
const config = useMemo(() => ({
  theme: 'dark',
  language: 'zh-TW'
}), []);
```

## useCallback 優化

### 回調函數記憶化

```typescript
const handleClick = useCallback(() => {
  doSomething(value);
}, [value]);
```

### 與 React.memo 組合

```typescript
const Child = memo(({ onClick }: { onClick: () => void }) => {
  return <button onClick={onClick}>點擊</button>;
});

function Parent() {
  const handleClick = useCallback(() => {
    // 處理邏輯
  }, []);
  
  return <Child onClick={handleClick} />;
}
```

## 列表優化

### key 的重要性

```typescript
// ✅ 正確：使用穩定的唯一 key
{items.map(item => (
  <Item key={item.id} data={item} />
))}

// ❌ 錯誤：使用索引作為 key（列表會重新排序時）
{items.map((item, index) => (
  <Item key={index} data={item} />
))}
```

### 虛擬列表

對於大量列表項目，使用虛擬列表庫（如 `react-window`）：

```typescript
import { FixedSizeList } from 'react-window';

<FixedSizeList
  height={600}
  itemCount={items.length}
  itemSize={50}
>
  {({ index, style }) => (
    <div style={style}>
      {items[index].name}
    </div>
  )}
</FixedSizeList>
```

## 代碼分割（Code Splitting）

### React.lazy

```typescript
import { lazy, Suspense } from 'react';

const LazyComponent = lazy(() => import('./LazyComponent'));

function App() {
  return (
    <Suspense fallback={<div>載入中...</div>}>
      <LazyComponent />
    </Suspense>
  );
}
```

### 路由級代碼分割

```typescript
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));

<Routes>
  <Route path="/" element={
    <Suspense fallback={<div>載入中...</div>}>
      <Home />
    </Suspense>
  } />
</Routes>
```

## 效能分析工具

### React DevTools Profiler

1. 安裝 React DevTools 瀏覽器擴展
2. 打開 Profiler 標籤
3. 記錄組件渲染時間
4. 分析效能瓶頸

### 使用方式

```typescript
import { Profiler } from 'react';

function onRenderCallback(id, phase, actualDuration) {
  console.log('組件:', id, '階段:', phase, '耗時:', actualDuration);
}

<Profiler id="App" onRender={onRenderCallback}>
  <App />
</Profiler>
```

## 常見優化模式

### 1. 避免在渲染中創建物件

```typescript
// ❌ 錯誤：每次渲染都創建新物件
function Component({ items }) {
  const config = { theme: 'dark' };
  return <Child config={config} />;
}

// ✅ 正確：使用 useMemo
function Component({ items }) {
  const config = useMemo(() => ({ theme: 'dark' }), []);
  return <Child config={config} />;
}
```

### 2. 避免在渲染中創建函數

```typescript
// ❌ 錯誤：每次渲染都創建新函數
function Component() {
  return <Child onClick={() => doSomething()} />;
}

// ✅ 正確：使用 useCallback
function Component() {
  const handleClick = useCallback(() => doSomething(), []);
  return <Child onClick={handleClick} />;
}
```

### 3. 條件渲染優化

```typescript
// ❌ 可能導致不必要的渲染
{condition && <ExpensiveComponent />}

// ✅ 使用早期返回
if (!condition) return null;
return <ExpensiveComponent />;
```

## 與 Angular 的對應關係

| Angular | React | 說明 |
|---------|-------|------|
| `OnPush` | `React.memo` | 減少重新渲染 |
| Pure Pipe | `useMemo` | 計算記憶化 |
| `trackBy` | `key` prop | 列表優化 |
| Lazy Loading | `React.lazy` | 代碼分割 |
| `ChangeDetectorRef.detectChanges()` | 強制渲染（不推薦） | 手動觸發 |

## 最佳實踐

1. **測量後優化**：使用 Profiler 找出實際問題
2. **不要過度優化**：簡單組件不需要 memo
3. **合理使用 Hooks**：useMemo 和 useCallback 有成本
4. **代碼分割**：按路由和功能分割代碼
5. **虛擬列表**：處理大量列表時使用

## 常見錯誤

1. **過度使用 memo**：
   ```typescript
   // ❌ 不需要：簡單組件
   const SimpleComponent = memo(() => <div>Hello</div>);
   ```

2. **錯誤的依賴陣列**：
   ```typescript
   // ❌ 錯誤：遺漏依賴
   const value = useMemo(() => compute(a, b), [a]);
   ```

3. **在 memo 中創建新物件**：
   ```typescript
   // ❌ 錯誤：每次都是新物件
   const Component = memo(({ onClick }) => (
     <Child config={{ theme: 'dark' }} />
   ));
   ```

## 下一步

完成本模組後，請繼續學習：
- 模組 10: React 19 新特性
- 模組 11: 專案實戰

