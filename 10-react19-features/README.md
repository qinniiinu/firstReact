# 模組 10: React 19 新特性

## 學習目標

本模組將介紹 React 19 的新特性和改進，幫助你了解最新的 React 功能和最佳實踐。

## React 19 主要新特性

### 1. Server Components（伺服器組件）

React 19 正式支援 Server Components，允許在伺服器端渲染組件。

**特點：**
- 減少客戶端 JavaScript 大小
- 直接訪問伺服器資源（資料庫、檔案系統等）
- 自動代碼分割
- 改善 SEO 和初始載入效能

### 2. Actions

Actions 用於處理表單提交和資料變更，與 Server Components 緊密整合。

```typescript
'use server';

export async function createUser(formData: FormData) {
  const name = formData.get('name');
  // 處理邏輯
}
```

### 3. use() Hook

`use()` Hook 用於讀取 Promise 或 Context 的值。

```typescript
import { use } from 'react';

function Component({ dataPromise }: { dataPromise: Promise<Data> }) {
  const data = use(dataPromise);
  return <div>{data.name}</div>;
}
```

### 4. useOptimistic Hook

`useOptimistic` 用於樂觀更新 UI，提供更好的用戶體驗。

```typescript
import { useOptimistic } from 'react';

const [optimisticState, addOptimistic] = useOptimistic(
  state,
  (currentState, optimisticValue) => {
    // 更新邏輯
  }
);
```

### 5. useFormStatus Hook

`useFormStatus` 用於在表單子組件中獲取提交狀態。

```typescript
import { useFormStatus } from 'react-dom';

function SubmitButton() {
  const { pending } = useFormStatus();
  return <button disabled={pending}>提交</button>;
}
```

### 6. useFormState Hook

`useFormState` 用於管理表單狀態和 Server Actions。

```typescript
import { useFormState } from 'react-dom';

const [state, formAction] = useFormState(submitAction, initialState);
```

### 7. ref as a Prop

React 19 允許 `ref` 作為普通的 prop 傳遞。

```typescript
function Component({ ref }: { ref: React.Ref<HTMLDivElement> }) {
  return <div ref={ref}>Content</div>;
}
```

### 8. 新的編譯器優化

React 19 引入了新的編譯器，自動優化組件渲染。

## Server Components

### 基本概念

Server Components 在伺服器端執行，不會發送到客戶端。

```typescript
// app/server-component.tsx
async function ServerComponent() {
  const data = await fetchData(); // 直接在伺服器執行
  
  return <div>{data.name}</div>;
}
```

### 與 Client Components 的區別

| Server Components | Client Components |
|-------------------|-------------------|
| 伺服器端執行 | 客戶端執行 |
| 不能使用 Hooks | 可以使用 Hooks |
| 不能使用瀏覽器 API | 可以使用瀏覽器 API |
| 直接訪問伺服器資源 | 透過 API 訪問 |

## Actions

### Server Actions

```typescript
'use server';

export async function createPost(formData: FormData) {
  const title = formData.get('title');
  // 在伺服器執行
  await saveToDatabase(title);
}
```

### 使用 Actions

```typescript
import { createPost } from './actions';

function Form() {
  return (
    <form action={createPost}>
      <input name="title" />
      <button type="submit">提交</button>
    </form>
  );
}
```

## use() Hook

### 讀取 Promise

```typescript
import { use } from 'react';

function DataComponent({ dataPromise }: { dataPromise: Promise<Data> }) {
  const data = use(dataPromise);
  return <div>{data.name}</div>;
}
```

### 讀取 Context

```typescript
const ThemeContext = createContext('light');

function Component() {
  const theme = use(ThemeContext);
  return <div>主題: {theme}</div>;
}
```

## useOptimistic Hook

### 樂觀更新

```typescript
import { useOptimistic } from 'react';

function TodoList({ todos }: { todos: Todo[] }) {
  const [optimisticTodos, addOptimistic] = useOptimistic(
    todos,
    (state, newTodo: Todo) => [...state, newTodo]
  );
  
  const addTodo = async (text: string) => {
    addOptimistic({ id: Date.now(), text, completed: false });
    await saveTodo(text);
  };
  
  return (
    <div>
      {optimisticTodos.map(todo => (
        <div key={todo.id}>{todo.text}</div>
      ))}
    </div>
  );
}
```

## 表單 Hooks

### useFormState

```typescript
import { useFormState } from 'react-dom';

async function submitForm(prevState: any, formData: FormData) {
  // 處理表單提交
  return { success: true };
}

function Form() {
  const [state, formAction] = useFormState(submitForm, null);
  
  return (
    <form action={formAction}>
      <input name="email" />
      <button type="submit">提交</button>
    </form>
  );
}
```

### useFormStatus

```typescript
import { useFormStatus } from 'react-dom';

function SubmitButton() {
  const { pending } = useFormStatus();
  
  return (
    <button type="submit" disabled={pending}>
      {pending ? '提交中...' : '提交'}
    </button>
  );
}
```

## ref as a Prop

### 新語法

```typescript
function Component({ ref }: { ref: React.Ref<HTMLDivElement> }) {
  return <div ref={ref}>Content</div>;
}

// 使用
<Component ref={divRef} />
```

## 編譯器優化

React 19 的新編譯器自動優化：
- 自動記憶化
- 減少不必要的重新渲染
- 優化條件渲染

## 遷移指南

### 從 React 18 遷移

1. **更新依賴**：升級到 React 19
2. **檢查破壞性變更**：查看遷移指南
3. **使用新特性**：逐步採用新功能
4. **測試**：確保應用正常運行

## 最佳實踐

1. **Server Components**：用於資料獲取和靜態內容
2. **Client Components**：用於互動性功能
3. **Actions**：處理表單提交和資料變更
4. **useOptimistic**：改善用戶體驗
5. **新編譯器**：利用自動優化

## 注意事項

1. **Server Components** 需要支援的框架（如 Next.js 13+）
2. **Actions** 需要 Server Components 環境
3. **use() Hook** 必須在組件或 Hook 中使用
4. **表單 Hooks** 需要 React DOM

## 下一步

完成本模組後，請繼續學習：
- 模組 11: 專案實戰

