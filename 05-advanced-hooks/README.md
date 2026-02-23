# 模組 5: 常用 Hooks 深入

## 學習目標

本模組將深入介紹 React 的進階 Hooks，包括效能優化相關的 Hooks 和自定義 Hooks，並透過與 Angular 的對比來理解這些概念。

## 進階 Hooks 概覽

### 1. useCallback - 記憶化函數

**用途**：記憶化回調函數，避免不必要的重新創建。

**Angular 對比**：Angular 中函數在每次變更檢測時都會重新創建，React 透過 useCallback 優化。

```typescript
const memoizedCallback = useCallback(() => {
  doSomething(a, b);
}, [a, b]);
```

### 2. useMemo - 記憶化值

**用途**：記憶化計算結果，避免重複計算。

**Angular 對比**：類似 Angular 的純管道（Pure Pipe）或計算屬性。

```typescript
const expensiveValue = useMemo(() => {
  return computeExpensiveValue(a, b);
}, [a, b]);
```

### 3. useRef - 引用

**用途**：獲取 DOM 引用或保存可變值而不觸發重新渲染。

**Angular 對比**：類似 Angular 的 `@ViewChild` 或 `ElementRef`。

```typescript
const inputRef = useRef<HTMLInputElement>(null);
```

### 4. useContext - Context 使用

**用途**：訂閱 Context 值（將在模組 8 詳細介紹）。

### 5. useReducer - 複雜狀態管理

**用途**：管理複雜狀態邏輯，類似 Redux 的 reducer。

**Angular 對比**：類似 Angular 的狀態管理模式。

## useCallback Hook

### 基本用法

```typescript
import { useCallback } from 'react';

function Component({ items, onItemClick }) {
  // 記憶化回調函數
  const handleClick = useCallback((id: number) => {
    onItemClick(id);
  }, [onItemClick]);
  
  return <ChildComponent onClick={handleClick} />;
}
```

### 使用場景

1. **傳遞給子組件的回調**：避免子組件不必要的重新渲染
2. **作為其他 Hook 的依賴**：確保依賴穩定

### 注意事項

- 不要過度使用：簡單的函數不需要 useCallback
- 依賴陣列必須正確：遺漏依賴會導致閉包問題

## useMemo Hook

### 基本用法

```typescript
import { useMemo } from 'react';

function Component({ items, filter }) {
  // 記憶化計算結果
  const filteredItems = useMemo(() => {
    return items.filter(item => item.category === filter);
  }, [items, filter]);
  
  return <div>{filteredItems.map(...)}</div>;
}
```

### 使用場景

1. **昂貴的計算**：避免每次渲染都重新計算
2. **參考相等性**：確保物件/陣列的參考穩定

### 注意事項

- 不要過度使用：簡單計算不需要 useMemo
- 記憶化本身也有成本：需要權衡

## useRef Hook

### DOM 引用

```typescript
import { useRef } from 'react';

function Component() {
  const inputRef = useRef<HTMLInputElement>(null);
  
  const focusInput = () => {
    inputRef.current?.focus();
  };
  
  return (
    <>
      <input ref={inputRef} />
      <button onClick={focusInput}>聚焦輸入框</button>
    </>
  );
}
```

### 保存可變值

```typescript
function Component() {
  const countRef = useRef(0);
  
  const increment = () => {
    countRef.current += 1; // 不會觸發重新渲染
    console.log(countRef.current);
  };
  
  return <button onClick={increment}>增加</button>;
}
```

### 與 useState 的區別

| 特性 | useState | useRef |
|------|----------|--------|
| 觸發重新渲染 | ✅ 是 | ❌ 否 |
| 可變值 | ❌ 不可變 | ✅ 可變 |
| 用途 | 狀態管理 | DOM 引用、可變值 |

## useReducer Hook

### 基本用法

```typescript
import { useReducer } from 'react';

// Reducer 函數
function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 };
    case 'decrement':
      return { count: state.count - 1 };
    default:
      return state;
  }
}

function Component() {
  const [state, dispatch] = useReducer(reducer, { count: 0 });
  
  return (
    <div>
      <p>計數: {state.count}</p>
      <button onClick={() => dispatch({ type: 'increment' })}>增加</button>
    </div>
  );
}
```

### 使用場景

- 複雜狀態邏輯
- 多個相關狀態
- 狀態更新邏輯集中管理

## 自定義 Hooks

### 概念

自定義 Hook 是重用狀態邏輯的機制，類似 Angular 的 Service。

**Angular Service：**
```typescript
@Injectable()
export class DataService {
  getData() { ... }
}
```

**React 自定義 Hook：**
```typescript
function useData() {
  const [data, setData] = useState(null);
  useEffect(() => {
    // 獲取資料
  }, []);
  return data;
}
```

### 命名規則

- 必須以 `use` 開頭
- 可以在多個組件間重用
- 可以調用其他 Hooks

### 範例：自定義 Hook

```typescript
// useFetch Hook
function useFetch<T>(url: string) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  
  useEffect(() => {
    fetch(url)
      .then(res => res.json())
      .then(data => {
        setData(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err);
        setLoading(false);
      });
  }, [url]);
  
  return { data, loading, error };
}

// 使用
function Component() {
  const { data, loading, error } = useFetch('/api/data');
  // ...
}
```

## 與 Angular 的對應關係

| Angular | React | 說明 |
|---------|-------|------|
| `@ViewChild` | `useRef` | DOM 引用 |
| `ElementRef` | `useRef` | 元素引用 |
| Pure Pipe | `useMemo` | 計算結果記憶化 |
| Service | 自定義 Hook | 邏輯重用 |
| `ngDoCheck` + 優化 | `useCallback` | 函數記憶化 |
| RxJS Subject | `useReducer` | 狀態管理 |

## 效能優化策略

### 1. 何時使用 useCallback

```typescript
// ✅ 需要：傳遞給 memo 組件
const handleClick = useCallback(() => {
  // ...
}, [deps]);

<MemoizedChild onClick={handleClick} />

// ❌ 不需要：簡單的內聯函數
<button onClick={() => doSomething()} />
```

### 2. 何時使用 useMemo

```typescript
// ✅ 需要：昂貴的計算
const expensiveValue = useMemo(() => {
  return heavyCalculation(data);
}, [data]);

// ❌ 不需要：簡單計算
const simpleValue = useMemo(() => a + b, [a, b]); // 過度使用
```

### 3. 組合使用

```typescript
const memoizedCallback = useCallback(() => {
  doSomething(expensiveValue);
}, [expensiveValue]);

const expensiveValue = useMemo(() => {
  return computeValue(a, b);
}, [a, b]);
```

## 常見錯誤

1. **過度使用 useCallback/useMemo**：
   ```typescript
   // ❌ 不需要
   const simpleCallback = useCallback(() => {
     console.log('hello');
   }, []);
   ```

2. **依賴陣列錯誤**：
   ```typescript
   // ❌ 遺漏依賴
   const callback = useCallback(() => {
     doSomething(value);
   }, []); // 缺少 value
   ```

3. **useRef 用於狀態**：
   ```typescript
   // ❌ 錯誤：不會觸發重新渲染
   const [count, setCount] = useState(0);
   countRef.current = count + 1; // 不會更新 UI
   ```

## 最佳實踐

1. **優先考慮可讀性**：不要過早優化
2. **使用 React DevTools**：分析效能問題
3. **合理使用 Hooks**：根據實際需求選擇
4. **自定義 Hook 提取邏輯**：提高代碼重用性
5. **測試自定義 Hook**：確保邏輯正確

## 下一步

完成本模組後，請繼續學習：
- 模組 6: 表單處理
- 模組 9: 效能優化（更深入的優化技巧）

