# 模組 4: State 管理與 Hooks 基礎

## 學習目標

本模組將幫助你理解 React 的 State 管理和基礎 Hooks，並透過與 Angular 的屬性綁定和生命週期鉤子對比來掌握 React 的狀態管理機制。

## State vs Angular 屬性

### 1. 基本概念

**Angular:**
- 組件屬性直接定義在類別中
- Change Detection 自動追蹤變化
- 可以直接修改屬性值

**React:**
- 使用 `useState` Hook 管理狀態
- 必須透過 setter 函數更新狀態
- 狀態更新會觸發組件重新渲染

### 2. 狀態定義與更新

**Angular:**
```typescript
export class Component {
  count = 0;
  name = 'John';
  
  increment() {
    this.count++; // 直接修改，Angular 會自動檢測
  }
}
```

**React:**
```typescript
function Component() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('John');
  
  const increment = () => {
    setCount(count + 1); // 必須使用 setter 函數
  };
}
```

## useState Hook

### 基本用法

```typescript
import { useState } from 'react';

function Component() {
  // 基本狀態
  const [count, setCount] = useState(0);
  
  // 物件狀態
  const [user, setUser] = useState({ name: 'John', age: 30 });
  
  // 陣列狀態
  const [items, setItems] = useState<string[]>([]);
  
  return (
    <div>
      <p>{count}</p>
      <button onClick={() => setCount(count + 1)}>增加</button>
    </div>
  );
}
```

### 函數式更新

```typescript
// 當新狀態依賴舊狀態時，使用函數式更新
setCount(prevCount => prevCount + 1);

// 物件狀態更新
setUser(prevUser => ({ ...prevUser, age: prevUser.age + 1 }));

// 陣列狀態更新
setItems(prevItems => [...prevItems, newItem]);
```

### 預設值

```typescript
// 基本值
const [count, setCount] = useState(0);

// 函數預設值（延遲初始化，只在首次渲染時執行）
const [data, setData] = useState(() => {
  return expensiveCalculation();
});
```

## useEffect Hook

### 基本概念

`useEffect` 用於處理副作用，類似 Angular 的生命週期鉤子：

| Angular | React | 說明 |
|---------|-------|------|
| `ngOnInit` | `useEffect(() => {}, [])` | 組件掛載後執行 |
| `ngOnDestroy` | `useEffect(() => { return () => {} }, [])` | 組件卸載時清理 |
| `ngOnChanges` | `useEffect(() => {}, [prop])` | 依賴變化時執行 |

### 基本用法

```typescript
import { useEffect } from 'react';

function Component() {
  // 每次渲染後執行（類似 ngDoCheck）
  useEffect(() => {
    console.log('組件渲染了');
  });
  
  // 只在掛載時執行一次（類似 ngOnInit）
  useEffect(() => {
    console.log('組件掛載了');
  }, []); // 空依賴陣列
  
  // 依賴變化時執行（類似 ngOnChanges）
  useEffect(() => {
    console.log('count 改變了');
  }, [count]); // 依賴 count
  
  // 清理函數（類似 ngOnDestroy）
  useEffect(() => {
    const timer = setInterval(() => {
      console.log('定時器執行');
    }, 1000);
    
    // 返回清理函數
    return () => {
      clearInterval(timer);
    };
  }, []);
}
```

### 常見使用場景

#### 1. 資料獲取

```typescript
useEffect(() => {
  async function fetchData() {
    const response = await fetch('/api/data');
    const data = await response.json();
    setData(data);
  }
  
  fetchData();
}, []); // 只在掛載時執行
```

#### 2. 訂閱與取消訂閱

```typescript
useEffect(() => {
  const subscription = observable.subscribe(data => {
    setData(data);
  });
  
  return () => {
    subscription.unsubscribe();
  };
}, []);
```

#### 3. DOM 操作

```typescript
useEffect(() => {
  const element = document.getElementById('my-element');
  if (element) {
    element.focus();
  }
}, []);
```

## 狀態更新規則

### 1. 不可變性（Immutability）

React 狀態必須是不可變的，更新時要創建新物件：

```typescript
// ❌ 錯誤：直接修改狀態
const [user, setUser] = useState({ name: 'John', age: 30 });
user.age = 31; // 不會觸發重新渲染

// ✅ 正確：創建新物件
setUser({ ...user, age: 31 });

// 陣列更新
const [items, setItems] = useState([1, 2, 3]);
// ✅ 正確
setItems([...items, 4]);
setItems(items.filter(item => item !== 2));
```

### 2. 批量更新

React 會批量處理狀態更新：

```typescript
// 這些更新會被批量處理
setCount(count + 1);
setName('New Name');
setAge(age + 1);
```

### 3. 異步更新

狀態更新是異步的：

```typescript
setCount(count + 1);
console.log(count); // 還是舊值

// 使用 useEffect 監聽變化
useEffect(() => {
  console.log(count); // 新值
}, [count]);
```

## 多個狀態管理

### 方式 1: 多個 useState

```typescript
const [name, setName] = useState('');
const [age, setAge] = useState(0);
const [email, setEmail] = useState('');
```

### 方式 2: 單一物件狀態

```typescript
const [formData, setFormData] = useState({
  name: '',
  age: 0,
  email: ''
});

// 更新單一欄位
setFormData({ ...formData, name: 'John' });
```

**選擇建議：**
- 相關的狀態使用物件
- 獨立的狀態使用多個 useState

## 與 Angular 的對應關係

| Angular | React | 說明 |
|---------|-------|------|
| `property = value` | `useState(value)` | 狀態定義 |
| `this.property = newValue` | `setProperty(newValue)` | 狀態更新 |
| `ngOnInit()` | `useEffect(() => {}, [])` | 初始化 |
| `ngOnDestroy()` | `useEffect(() => { return () => {} }, [])` | 清理 |
| `ngOnChanges()` | `useEffect(() => {}, [prop])` | 依賴變化 |
| `ngDoCheck()` | `useEffect(() => {})` | 每次渲染 |
| Change Detection | 自動重新渲染 | 狀態更新觸發 |

## 常見錯誤

1. **直接修改狀態**：
   ```typescript
   // ❌ 錯誤
   const [items, setItems] = useState([1, 2, 3]);
   items.push(4);
   
   // ✅ 正確
   setItems([...items, 4]);
   ```

2. **忘記依賴陣列**：
   ```typescript
   // ❌ 可能導致無限循環
   useEffect(() => {
     setCount(count + 1);
   }); // 缺少依賴陣列
   
   // ✅ 正確
   useEffect(() => {
     // 只在需要時執行
   }, [count]);
   ```

3. **在條件語句中使用 Hook**：
   ```typescript
   // ❌ 錯誤：Hook 必須在頂層調用
   if (condition) {
     const [count, setCount] = useState(0);
   }
   
   // ✅ 正確
   const [count, setCount] = useState(0);
   if (condition) {
     // 使用 count
   }
   ```

## 最佳實踐

1. **使用函數式更新**：當新狀態依賴舊狀態時
2. **合理使用依賴陣列**：避免不必要的重新執行
3. **清理副作用**：在 useEffect 中返回清理函數
4. **狀態提升**：將共享狀態提升到最近的共同父組件
5. **避免過度使用 useState**：考慮使用 useReducer 管理複雜狀態

## 下一步

完成本模組後，請繼續學習：
- 模組 5: 常用 Hooks 深入
- 模組 6: 表單處理

