# 模組 8: Context API 與狀態管理

## 學習目標

本模組將幫助你理解 React 的 Context API 和狀態管理方案，並透過與 Angular 的依賴注入對比來掌握 React 的狀態共享機制。

## Context API vs Angular 依賴注入

### 1. 基本概念

**Angular:**
- 使用依賴注入（DI）系統
- 透過 `@Injectable()` 裝飾器提供服務
- 在組件中注入服務使用

**React:**
- 使用 Context API 共享狀態
- 透過 `createContext` 和 `Provider` 提供上下文
- 在組件中使用 `useContext` Hook 消費上下文

### 2. Angular 服務

```typescript
@Injectable({ providedIn: 'root' })
export class AuthService {
  isAuthenticated = false;
  
  login() {
    this.isAuthenticated = true;
  }
}

// 使用
constructor(private authService: AuthService) {}
```

### 3. React Context

```typescript
const AuthContext = createContext<AuthContextType | null>(null);

function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  
  const login = () => setIsAuthenticated(true);
  
  return (
    <AuthContext.Provider value={{ isAuthenticated, login }}>
      {children}
    </AuthContext.Provider>
  );
}

// 使用
const { isAuthenticated, login } = useContext(AuthContext);
```

## Context API 基礎

### 創建 Context

```typescript
import { createContext } from 'react';

interface ThemeContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | null>(null);
```

### 提供 Context

```typescript
function ThemeProvider({ children }) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };
  
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
```

### 消費 Context

```typescript
function Component() {
  const context = useContext(ThemeContext);
  
  if (!context) {
    throw new Error('Component must be used within ThemeProvider');
  }
  
  const { theme, toggleTheme } = context;
  
  return (
    <div>
      <p>當前主題: {theme}</p>
      <button onClick={toggleTheme}>切換主題</button>
    </div>
  );
}
```

## 自定義 Hook 封裝

### 創建自定義 Hook

```typescript
function useTheme() {
  const context = useContext(ThemeContext);
  
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  
  return context;
}
```

### 使用自定義 Hook

```typescript
function Component() {
  const { theme, toggleTheme } = useTheme();
  // ...
}
```

## 多個 Context

### 組合多個 Provider

```typescript
function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <LanguageProvider>
          <YourApp />
        </LanguageProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
```

## 狀態管理庫

### Redux

類似 Angular 的 NgRx，提供可預測的狀態管理。

```typescript
// 安裝
npm install @reduxjs/toolkit react-redux

// Store 設置
import { configureStore } from '@reduxjs/toolkit';
import counterReducer from './counterSlice';

const store = configureStore({
  reducer: {
    counter: counterReducer
  }
});
```

### Zustand

輕量級狀態管理庫，類似 Angular 的簡單服務。

```typescript
// 安裝
npm install zustand

// Store 定義
import create from 'zustand';

const useStore = create((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 }))
}));
```

## Context API 最佳實踐

### 1. 拆分 Context

不要將所有狀態放在一個 Context 中：

```typescript
// ❌ 不好：所有狀態在一個 Context
const AppContext = createContext({ theme, auth, language, ... });

// ✅ 好：按功能拆分
const ThemeContext = createContext(...);
const AuthContext = createContext(...);
const LanguageContext = createContext(...);
```

### 2. 使用自定義 Hook

封裝 Context 的使用邏輯：

```typescript
function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
```

### 3. 避免過度使用

Context 適合：
- 主題、語言等全局設置
- 用戶認證狀態
- 需要跨多層組件傳遞的狀態

不適合：
- 頻繁更新的狀態（會導致所有消費者重新渲染）
- 組件內部狀態
- 父子組件通訊（使用 props）

## 與 Angular 的對應關係

| Angular | React | 說明 |
|---------|-------|------|
| `@Injectable()` | `createContext` + `Provider` | 服務/上下文定義 |
| `providedIn: 'root'` | `Provider` 在根組件 | 全局提供 |
| `constructor(private service: Service)` | `useContext(Context)` | 注入/消費 |
| `NgRx Store` | Redux / Zustand | 狀態管理庫 |
| `Observable` | Context + State | 響應式狀態 |

## 常見模式

### 1. 認證 Context

```typescript
const AuthContext = createContext<AuthContextType | null>(null);

function AuthProvider({ children }) {
  const [user, setUser] = useState<User | null>(null);
  
  const login = async (credentials: Credentials) => {
    // 登入邏輯
  };
  
  const logout = () => {
    setUser(null);
  };
  
  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
```

### 2. 主題 Context

```typescript
const ThemeContext = createContext<ThemeContextType | null>(null);

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);
  
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
```

## 效能考量

### 問題：Context 更新會導致所有消費者重新渲染

```typescript
// ❌ 問題：任何狀態更新都會導致所有消費者重新渲染
const AppContext = createContext({
  theme: 'light',
  user: null,
  // ... 很多狀態
});

// ✅ 解決：拆分 Context 或使用狀態管理庫
const ThemeContext = createContext(...);
const UserContext = createContext(...);
```

### 優化策略

1. **拆分 Context**：按功能拆分，減少不必要的重新渲染
2. **使用 useMemo**：記憶化 Context 值
3. **狀態管理庫**：使用 Redux/Zustand 進行細粒度更新

## 下一步

完成本模組後，請繼續學習：
- 模組 9: 效能優化
- 模組 10: React 19 新特性

