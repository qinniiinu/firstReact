# 模組 3: 組件與 Props（對比 Angular Input/Output）

## 學習目標

本模組將幫助你理解 React 組件的 Props 機制，並透過與 Angular 的 `@Input()` 和 `@Output()` 對比來掌握組件間的通訊方式。

## Props vs Angular Input/Output

### 1. 基本概念

**Angular:**
- `@Input()`: 接收父組件傳入的資料
- `@Output()`: 向父組件發送事件
- 使用 `EventEmitter` 發送事件

**React:**
- `Props`: 父組件傳遞給子組件的所有資料
- 透過函數 props 向父組件傳遞事件
- 單向資料流：資料向下，事件向上

### 2. 傳遞資料（Input）

**Angular:**
```typescript
// 子組件
@Input() name!: string;
@Input() age!: number;

// 父組件模板
<child-component [name]="userName" [age]="userAge"></child-component>
```

**React:**
```typescript
// 子組件
interface ChildProps {
  name: string;
  age: number;
}

function Child({ name, age }: ChildProps) {
  return <div>{name} - {age}</div>;
}

// 父組件
<Child name={userName} age={userAge} />
```

### 3. 傳遞事件（Output）

**Angular:**
```typescript
// 子組件
@Output() onClick = new EventEmitter<void>();

handleClick() {
  this.onClick.emit();
}

// 父組件模板
<child-component (onClick)="handleChildClick()"></child-component>
```

**React:**
```typescript
// 子組件
interface ChildProps {
  onClick: () => void;
}

function Child({ onClick }: ChildProps) {
  return <button onClick={onClick}>點擊</button>;
}

// 父組件
<Child onClick={handleChildClick} />
```

## Props 類型定義

### TypeScript 介面定義

```typescript
// 定義 Props 介面
interface UserCardProps {
  name: string;
  age: number;
  email?: string; // 可選屬性
  onEdit?: (id: number) => void; // 函數屬性
}

// 使用 Props
function UserCard({ name, age, email, onEdit }: UserCardProps) {
  return (
    <div>
      <h3>{name}</h3>
      <p>年齡: {age}</p>
      {email && <p>Email: {email}</p>}
      {onEdit && <button onClick={() => onEdit(1)}>編輯</button>}
    </div>
  );
}
```

### 預設值設定

```typescript
// 方式 1: 使用預設參數
function UserCard({ name, age = 18 }: UserCardProps) {
  // ...
}

// 方式 2: 使用 defaultProps（類別組件方式，不推薦）
// React 19 推薦使用預設參數
```

## 組件通訊模式

### 1. 父組件 → 子組件（Props）

```typescript
// 父組件
function Parent() {
  const data = 'Hello from Parent';
  return <Child message={data} />;
}

// 子組件
function Child({ message }: { message: string }) {
  return <div>{message}</div>;
}
```

### 2. 子組件 → 父組件（回調函數）

```typescript
// 父組件
function Parent() {
  const handleChildClick = (value: string) => {
    console.log('收到子組件資料:', value);
  };
  
  return <Child onButtonClick={handleChildClick} />;
}

// 子組件
function Child({ onButtonClick }: { onButtonClick: (value: string) => void }) {
  return (
    <button onClick={() => onButtonClick('Hello from Child')}>
      點擊我
    </button>
  );
}
```

### 3. 兄弟組件通訊（透過父組件）

```typescript
// 父組件管理狀態，傳遞給兩個子組件
function Parent() {
  const [sharedState, setSharedState] = useState('');
  
  return (
    <>
      <ChildA value={sharedState} onChange={setSharedState} />
      <ChildB value={sharedState} />
    </>
  );
}
```

## 進階 Props 用法

### 1. 展開運算子（Spread Operator）

```typescript
// 傳遞多個 props
const props = { name: 'John', age: 30, email: 'john@example.com' };
<UserCard {...props} />

// 合併 props
<UserCard {...defaultProps} {...customProps} />
```

### 2. Children Prop

```typescript
// 類似 Angular 的 <ng-content>
interface ContainerProps {
  children: React.ReactNode;
}

function Container({ children }: ContainerProps) {
  return <div className="container">{children}</div>;
}

// 使用
<Container>
  <p>這是 children 內容</p>
</Container>
```

### 3. Render Props 模式

```typescript
// 傳遞渲染函數作為 prop
interface DataRendererProps {
  render: (data: string) => React.ReactNode;
}

function DataRenderer({ render }: DataRendererProps) {
  const data = 'Some data';
  return <div>{render(data)}</div>;
}

// 使用
<DataRenderer render={(data) => <p>{data}</p>} />
```

## Props 驗證與預設值

### React 19 推薦方式（TypeScript）

```typescript
// 使用 TypeScript 進行類型檢查
interface Props {
  name: string;
  age?: number;
}

function Component({ name, age = 18 }: Props) {
  // TypeScript 會在編譯時檢查類型
  return <div>{name} - {age}</div>;
}
```

### PropTypes（JavaScript 專案）

```typescript
import PropTypes from 'prop-types';

function Component({ name, age }) {
  return <div>{name} - {age}</div>;
}

Component.propTypes = {
  name: PropTypes.string.isRequired,
  age: PropTypes.number,
};

Component.defaultProps = {
  age: 18,
};
```

## 與 Angular 的對應關係

| Angular | React | 說明 |
|---------|-------|------|
| `@Input() name` | `{ name }: Props` | 接收父組件資料 |
| `@Input() name = 'default'` | `{ name = 'default' }: Props` | 預設值 |
| `@Output() event = new EventEmitter()` | `onEvent: () => void` | 事件輸出 |
| `event.emit(data)` | `onEvent(data)` | 觸發事件 |
| `<ng-content>` | `children` prop | 內容投影 |
| `@Input() set name()` | 在組件內處理 | Setter 邏輯 |
| `ngOnChanges()` | `useEffect(() => {}, [prop])` | Props 變化監聽 |

## 最佳實踐

1. **使用 TypeScript 定義 Props 類型**：提供類型安全和更好的開發體驗
2. **Props 應該是唯讀的**：不要在子組件中直接修改 props
3. **使用描述性的 prop 名稱**：特別是事件處理器，使用 `on` 前綴
4. **合理使用 children**：當組件需要內容投影時
5. **避免過度傳遞 props**：考慮使用 Context API 或狀態管理

## 常見錯誤

1. **直接修改 props**：
   ```typescript
   // ❌ 錯誤
   function Child({ count }: { count: number }) {
     count++; // 不能直接修改
   }
   
   // ✅ 正確：透過回調通知父組件
   function Child({ count, onIncrement }: Props) {
     return <button onClick={onIncrement}>增加</button>;
   }
   ```

2. **忘記 key prop**：
   ```typescript
   // ❌ 錯誤：列表渲染時缺少 key
   {items.map(item => <Item name={item.name} />)}
   
   // ✅ 正確
   {items.map(item => <Item key={item.id} name={item.name} />)}
   ```

## 下一步

完成本模組後，請繼續學習：
- 模組 4: State 管理與 Hooks 基礎
- 模組 5: 常用 Hooks 深入

