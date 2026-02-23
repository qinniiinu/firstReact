# 模組 11: 專案實戰

## 學習目標

本模組將透過一個完整的 Todo App 專案實戰，整合前面所學的所有 React 知識，並提供與 Angular 版本的對比，幫助你全面掌握 React 19 的開發方式。

## 專案概述

本專案將實作一個功能完整的 Todo 應用程式，包含：

1. **待辦事項管理**：新增、編輯、刪除、標記完成
2. **狀態管理**：使用 React Hooks 管理應用狀態
3. **表單處理**：受控組件和表單驗證
4. **列表渲染**：動態列表和條件渲染
5. **本地儲存**：使用 localStorage 持久化資料
6. **TypeScript**：完整的類型定義
7. **組件結構**：合理的組件拆分和組織

## 專案結構

```
11-project-practice/
├── README.md
├── examples/
│   ├── TodoApp.tsx          # 主應用組件
│   ├── TodoList.tsx          # 待辦事項列表組件
│   ├── TodoItem.tsx          # 單一待辦事項組件
│   ├── TodoForm.tsx          # 表單組件
│   ├── TodoFilter.tsx         # 篩選組件
│   ├── types.ts              # TypeScript 類型定義
│   └── hooks/
│       ├── useTodos.ts       # 自定義 Hook：待辦事項管理
│       └── useLocalStorage.ts # 自定義 Hook：本地儲存
```

## 功能需求

### 1. 待辦事項 CRUD

- ✅ 新增待辦事項
- ✅ 編輯待辦事項
- ✅ 刪除待辦事項
- ✅ 標記完成/未完成
- ✅ 清除所有已完成項目

### 2. 篩選功能

- ✅ 顯示全部
- ✅ 顯示未完成
- ✅ 顯示已完成

### 3. 資料持久化

- ✅ 使用 localStorage 儲存資料
- ✅ 頁面重新載入後恢復資料

### 4. 表單驗證

- ✅ 輸入驗證
- ✅ 錯誤提示

## 技術要點

### 1. 狀態管理

使用 `useState` 和自定義 Hook 管理狀態：

```typescript
const [todos, setTodos] = useState<Todo[]>([]);
const [filter, setFilter] = useState<FilterType>('all');
```

### 2. 自定義 Hooks

封裝業務邏輯到自定義 Hooks：

```typescript
function useTodos() {
  // 待辦事項管理邏輯
}

function useLocalStorage<T>(key: string, initialValue: T) {
  // 本地儲存邏輯
}
```

### 3. 組件拆分

按照單一職責原則拆分組件：

- `TodoApp`：主容器組件
- `TodoList`：列表展示組件
- `TodoItem`：單一項目組件
- `TodoForm`：表單輸入組件
- `TodoFilter`：篩選控制組件

### 4. TypeScript 類型定義

完整的類型定義確保類型安全：

```typescript
interface Todo {
  id: number;
  text: string;
  completed: boolean;
  createdAt: Date;
}
```

## 與 Angular 版本的對比

### Angular 版本特點

- 使用 `@Component` 裝飾器
- 使用 `@Input()` 和 `@Output()` 進行組件通訊
- 使用 `*ngFor` 和 `*ngIf` 進行模板渲染
- 使用 Service 管理業務邏輯
- 使用 `[(ngModel)]` 進行雙向綁定

### React 版本特點

- 使用函數式組件
- 使用 Props 進行組件通訊
- 使用 `map()` 和條件渲染
- 使用自定義 Hooks 管理業務邏輯
- 使用受控組件進行表單處理

## 實作步驟

1. **設置專案結構**：創建必要的檔案和資料夾
2. **定義類型**：定義 TypeScript 介面
3. **實作自定義 Hooks**：封裝業務邏輯
4. **實作組件**：按照功能拆分組件
5. **整合測試**：確保所有功能正常運作

## 最佳實踐

### 1. 組件設計

- **單一職責**：每個組件只負責一個功能
- **可重用性**：組件應該可以在不同場景重用
- **Props 類型**：使用 TypeScript 定義明確的 Props 類型

### 2. 狀態管理

- **狀態提升**：將共享狀態提升到最近的共同父組件
- **自定義 Hooks**：封裝複雜的狀態邏輯
- **不可變性**：永遠不直接修改狀態

### 3. 效能優化

- **React.memo**：對昂貴的組件使用 memo
- **useMemo**：記憶化昂貴的計算
- **useCallback**：記憶化回調函數

### 4. 代碼組織

- **檔案結構**：按功能組織檔案
- **類型定義**：集中管理類型定義
- **自定義 Hooks**：放在 hooks 資料夾中

## 擴展功能建議

完成基本功能後，可以考慮添加：

1. **編輯功能**：雙擊待辦事項進行編輯
2. **拖拽排序**：使用拖拽重新排序
3. **分類標籤**：為待辦事項添加分類
4. **優先級**：設置優先級
5. **到期日期**：設置到期日期和提醒
6. **搜尋功能**：搜尋待辦事項
7. **動畫效果**：添加過渡動畫

## 測試建議

1. **功能測試**：測試所有 CRUD 操作
2. **邊界情況**：測試空列表、長文字等
3. **持久化測試**：測試資料是否正確儲存和恢復
4. **表單驗證**：測試表單驗證邏輯

## 學習重點

透過這個專案，你應該掌握：

1. ✅ React 19 函數式組件的完整開發流程
2. ✅ Hooks 的實際應用（useState、useEffect、自定義 Hooks）
3. ✅ 組件拆分和組織的最佳實踐
4. ✅ TypeScript 在 React 中的使用
5. ✅ 表單處理和驗證
6. ✅ 狀態管理和資料流
7. ✅ 本地儲存的使用

## 下一步

完成本專案後，建議：

1. **閱讀 React 官方文檔**：深入了解各個 API
2. **實作更多專案**：透過實作鞏固知識
3. **學習進階主題**：Server Components、Next.js 等
4. **參與開源專案**：學習最佳實踐

## 參考資源

- [React 官方文檔](https://react.dev)
- [TypeScript 手冊](https://www.typescriptlang.org/docs/)
- [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app/)

