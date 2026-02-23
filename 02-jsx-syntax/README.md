# 模組 2: JSX 語法與模板對比

## 學習目標

本模組將幫助你理解 JSX（JavaScript XML）語法，並透過與 Angular 模板語法的對比來快速掌握 React 的模板寫法。

## JSX vs Angular 模板

### 1. 基本語法

**Angular 模板：**
```html
<div>
  <h1>{{ title }}</h1>
  <p>Hello, {{ name }}!</p>
</div>
```

**React JSX：**
```tsx
<div>
  <h1>{title}</h1>
  <p>Hello, {name}!</p>
</div>
```

### 2. 表達式語法

**Angular：**
- 使用雙大括號 `{{ }}` 進行插值
- 支援管道（Pipes）進行資料轉換

**React：**
- 使用單大括號 `{ }` 進行表達式
- 直接在 JSX 中使用 JavaScript 表達式

## 屬性綁定

### Angular 屬性綁定

```html
<!-- 屬性綁定 -->
<img [src]="imageUrl" [alt]="imageAlt">

<!-- 類別綁定 -->
<div [class.active]="isActive"></div>
<div [ngClass]="{active: isActive, disabled: isDisabled}"></div>

<!-- 樣式綁定 -->
<div [style.color]="textColor"></div>
<div [ngStyle]="{color: textColor, fontSize: fontSize}"></div>
```

### React 屬性綁定

```tsx
// 屬性綁定（使用大括號）
<img src={imageUrl} alt={imageAlt} />

// 類別綁定
<div className={isActive ? 'active' : ''}></div>
<div className={`base-class ${isActive ? 'active' : ''}`}></div>

// 樣式綁定（使用物件）
<div style={{ color: textColor }}></div>
<div style={{ color: textColor, fontSize: fontSize }}></div>
```

**重要差異：**
- React 使用 `className` 而非 `class`（因為 `class` 是 JavaScript 保留字）
- React 的 `style` 屬性接受物件，屬性名使用駝峰命名（camelCase）

## 事件綁定

### Angular 事件綁定

```html
<button (click)="handleClick()">點擊</button>
<button (click)="handleClick($event)">點擊</button>
<input (input)="handleInput($event)">
```

### React 事件綁定

```tsx
<button onClick={handleClick}>點擊</button>
<button onClick={(e) => handleClick(e)}>點擊</button>
<input onChange={(e) => handleInput(e)} />
```

**重要差異：**
- React 事件處理器使用 `on` 前綴 + 事件名（駝峰命名）
- React 事件物件是合成事件（SyntheticEvent），行為類似原生事件但統一跨瀏覽器

## 條件渲染

### Angular 條件渲染

```html
<!-- *ngIf -->
<div *ngIf="isVisible">可見內容</div>
<div *ngIf="isVisible; else elseBlock">可見內容</div>
<ng-template #elseBlock>不可見內容</ng-template>

<!-- [ngSwitch] -->
<div [ngSwitch]="status">
  <div *ngSwitchCase="'loading'">載入中...</div>
  <div *ngSwitchCase="'success'">成功</div>
  <div *ngSwitchDefault>預設</div>
</div>
```

### React 條件渲染

```tsx
// 使用 && 運算子
{isVisible && <div>可見內容</div>}

// 使用三元運算子
{isVisible ? (
  <div>可見內容</div>
) : (
  <div>不可見內容</div>
)}

// 使用 if-else 邏輯
{(() => {
  if (status === 'loading') return <div>載入中...</div>;
  if (status === 'success') return <div>成功</div>;
  return <div>預設</div>;
})()}
```

## 列表渲染

### Angular 列表渲染

```html
<!-- *ngFor -->
<ul>
  <li *ngFor="let item of items; let i = index">
    {{ i }}: {{ item.name }}
  </li>
</ul>

<!-- 使用 trackBy 優化 -->
<ul>
  <li *ngFor="let item of items; trackBy: trackByFn">
    {{ item.name }}
  </li>
</ul>
```

### React 列表渲染

```tsx
// 使用 map
<ul>
  {items.map((item, index) => (
    <li key={item.id}>
      {index}: {item.name}
    </li>
  ))}
</ul>

// key 的重要性：React 使用 key 來識別列表項目的變化
// 類似 Angular 的 trackBy，但 key 是必需的
```

**重要差異：**
- React 必須為每個列表項目提供唯一的 `key` prop
- `key` 幫助 React 識別哪些項目改變、新增或刪除
- 不應使用索引作為 key（除非列表不會重新排序）

## 表單綁定

### Angular 表單綁定

```html
<!-- 模板驅動表單 -->
<input [(ngModel)]="name" name="name">

<!-- 響應式表單 -->
<input [formControl]="nameControl">
```

### React 表單綁定

```tsx
// 受控組件（Controlled Component）
const [name, setName] = useState('');

<input
  value={name}
  onChange={(e) => setName(e.target.value)}
/>

// 非受控組件（Uncontrolled Component）
const inputRef = useRef<HTMLInputElement>(null);
<input ref={inputRef} />
```

## JSX 特殊規則

### 1. 必須有單一根元素

```tsx
// ❌ 錯誤
return (
  <div>第一個</div>
  <div>第二個</div>
);

// ✅ 正確：使用 Fragment
return (
  <>
    <div>第一個</div>
    <div>第二個</div>
  </>
);

// ✅ 或使用 React.Fragment
return (
  <React.Fragment>
    <div>第一個</div>
    <div>第二個</div>
  </React.Fragment>
);
```

### 2. 自閉合標籤

```tsx
// ✅ 正確
<img src="..." alt="..." />
<br />
<input type="text" />

// ❌ 錯誤（在 JSX 中）
<img src="..." alt="..."></img>
```

### 3. 註解語法

```tsx
{/* 這是 JSX 註解 */}
<div>
  {/* 多行註解
      也可以這樣寫 */}
</div>
```

## 與 Angular 的對應關係

| Angular | React JSX | 說明 |
|---------|-----------|------|
| `{{ value }}` | `{value}` | 表達式插值 |
| `[property]="value"` | `property={value}` | 屬性綁定 |
| `(event)="handler()"` | `onEvent={handler}` | 事件綁定 |
| `*ngIf` | `{condition && <Component />}` | 條件渲染 |
| `*ngFor` | `{items.map(item => <Item key={...} />)}` | 列表渲染 |
| `[ngClass]` | `className={...}` | 類別綁定 |
| `[ngStyle]` | `style={{...}}` | 樣式綁定 |
| `[(ngModel)]` | `value={state} onChange={setState}` | 雙向綁定 |
| `<ng-template>` | `{condition ? <A /> : <B />}` | 模板片段 |

## 學習重點

1. **JSX 是 JavaScript 的擴展**：可以在 JSX 中使用任何 JavaScript 表達式
2. **屬性名使用駝峰命名**：`onClick`、`className`、`htmlFor` 等
3. **key 的重要性**：列表渲染時必須提供唯一的 key
4. **受控 vs 非受控組件**：理解兩種表單處理方式

## 下一步

完成本模組後，請繼續學習：
- 模組 3: 組件與 Props
- 模組 4: State 管理與 Hooks 基礎

