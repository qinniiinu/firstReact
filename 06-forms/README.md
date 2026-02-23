# 模組 6: 表單處理

## 學習目標

本模組將幫助你理解 React 的表單處理方式，包括受控組件、非受控組件、表單驗證，以及 React 19 的新表單 Hooks。

## 受控組件 vs Angular 雙向綁定

### 1. Angular 雙向綁定

**Angular:**
```html
<input [(ngModel)]="name" />
<p>{{ name }}</p>
```

Angular 的 `[(ngModel)]` 提供了簡單的雙向綁定。

### 2. React 受控組件

**React:**
```typescript
const [name, setName] = useState('');

<input
  value={name}
  onChange={(e) => setName(e.target.value)}
/>
<p>{name}</p>
```

React 使用單向資料流，透過 `value` 和 `onChange` 實現類似雙向綁定的效果。

## 受控組件（Controlled Components）

### 基本概念

受控組件的值由 React 狀態控制，每次輸入都會更新狀態並觸發重新渲染。

```typescript
function Form() {
  const [value, setValue] = useState('');
  
  return (
    <input
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  );
}
```

### 優點

- 完全控制表單資料
- 即時驗證
- 條件式禁用/啟用欄位
- 統一管理表單狀態

### 缺點

- 每個輸入都需要狀態
- 可能導致過多重新渲染

## 非受控組件（Uncontrolled Components）

### 基本概念

非受控組件使用 `ref` 直接訪問 DOM，類似傳統 HTML 表單。

```typescript
function Form() {
  const inputRef = useRef<HTMLInputElement>(null);
  
  const handleSubmit = () => {
    console.log(inputRef.current?.value);
  };
  
  return (
    <input ref={inputRef} />
  );
}
```

### 使用場景

- 簡單表單
- 不需要即時驗證
- 效能考量（減少重新渲染）

## 表單驗證

### 基本驗證

```typescript
function Form() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  
  const validateEmail = (value: string) => {
    if (!value.includes('@')) {
      setError('請輸入有效的 Email');
      return false;
    }
    setError('');
    return true;
  };
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmail(value);
    validateEmail(value);
  };
  
  return (
    <div>
      <input
        type="email"
        value={email}
        onChange={handleChange}
      />
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
}
```

### 驗證時機

1. **即時驗證**：每次輸入時驗證
2. **失焦驗證**：失去焦點時驗證
3. **提交驗證**：提交表單時驗證

## React 19 表單 Hooks

### useFormState

`useFormState` 用於管理表單狀態和提交處理。

```typescript
import { useFormState } from 'react-dom';

function Form() {
  const [state, formAction] = useFormState(submitForm, initialState);
  
  return (
    <form action={formAction}>
      <input name="email" />
      <button type="submit">提交</button>
    </form>
  );
}
```

### useFormStatus

`useFormStatus` 用於獲取表單提交狀態（在表單的子組件中使用）。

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

## 表單元素處理

### 文字輸入

```typescript
const [text, setText] = useState('');
<input
  type="text"
  value={text}
  onChange={(e) => setText(e.target.value)}
/>
```

### 文字區域

```typescript
const [textarea, setTextarea] = useState('');
<textarea
  value={textarea}
  onChange={(e) => setTextarea(e.target.value)}
/>
```

### 選擇框

```typescript
const [selected, setSelected] = useState('');
<select value={selected} onChange={(e) => setSelected(e.target.value)}>
  <option value="">請選擇</option>
  <option value="option1">選項 1</option>
  <option value="option2">選項 2</option>
</select>
```

### 複選框

```typescript
const [checked, setChecked] = useState(false);
<input
  type="checkbox"
  checked={checked}
  onChange={(e) => setChecked(e.target.checked)}
/>
```

### 單選按鈕

```typescript
const [option, setOption] = useState('option1');
<input
  type="radio"
  value="option1"
  checked={option === 'option1'}
  onChange={(e) => setOption(e.target.value)}
/>
```

## 多欄位表單

### 方式 1: 多個狀態

```typescript
const [name, setName] = useState('');
const [email, setEmail] = useState('');
const [age, setAge] = useState('');
```

### 方式 2: 單一物件狀態（推薦）

```typescript
const [formData, setFormData] = useState({
  name: '',
  email: '',
  age: ''
});

const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value
  });
};
```

## 表單提交

### 基本提交

```typescript
const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  // 處理表單資料
  console.log(formData);
};
```

### 使用 FormData

```typescript
const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  const formData = new FormData(e.currentTarget);
  const data = Object.fromEntries(formData);
  console.log(data);
};
```

## 與 Angular 的對應關係

| Angular | React | 說明 |
|---------|-------|------|
| `[(ngModel)]` | `value` + `onChange` | 雙向綁定 |
| `#ref="ngModel"` | `useRef` | 表單引用 |
| `ngForm` | `<form>` + `onSubmit` | 表單處理 |
| `FormGroup` | 物件狀態 | 表單組 |
| `FormControl` | `useState` | 單一控制項 |
| `validators` | 自定義驗證函數 | 驗證器 |
| `FormBuilder` | 自定義 Hook | 表單建構器 |

## React 19 新特性

### 1. useFormState

用於管理表單狀態和 Server Actions。

### 2. useFormStatus

用於在表單子組件中獲取提交狀態。

### 3. 原生表單支援

React 19 增強了對原生 HTML 表單的支援。

## 最佳實踐

1. **優先使用受控組件**：提供更好的控制和驗證
2. **統一管理表單狀態**：使用物件狀態管理多個欄位
3. **即時驗證**：提供更好的用戶體驗
4. **錯誤訊息顯示**：清楚地顯示驗證錯誤
5. **禁用提交按鈕**：防止重複提交
6. **使用 React 19 Hooks**：利用新的表單 Hooks 簡化代碼

## 常見錯誤

1. **忘記 preventDefault**：
   ```typescript
   // ❌ 錯誤：會導致頁面重新載入
   const handleSubmit = () => { ... };
   
   // ✅ 正確
   const handleSubmit = (e: React.FormEvent) => {
     e.preventDefault();
     ...
   };
   ```

2. **直接修改狀態**：
   ```typescript
   // ❌ 錯誤
   formData.name = 'new name';
   
   // ✅ 正確
   setFormData({ ...formData, name: 'new name' });
   ```

3. **缺少 name 屬性**：
   ```typescript
   // ❌ 錯誤：使用 FormData 時需要 name
   <input value={value} onChange={...} />
   
   // ✅ 正確
   <input name="fieldName" value={value} onChange={...} />
   ```

## 下一步

完成本模組後，請繼續學習：
- 模組 7: 路由導航
- 模組 8: Context API 與狀態管理

