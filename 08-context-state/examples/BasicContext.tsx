/**
 * Context API 基本範例
 * 對比 Angular 的依賴注入
 */

import { createContext, useContext, useState, ReactNode } from 'react';

// ============================================
// 1. 定義 Context 類型
// ============================================
interface ThemeContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

// ============================================
// 2. 創建 Context
// 類似 Angular 的 @Injectable()
// ============================================
const ThemeContext = createContext<ThemeContextType | null>(null);

// ============================================
// 3. 創建 Provider 組件
// 類似 Angular 的 Service，但需要包裝組件
// ============================================
function ThemeProvider({ children }: { children: ReactNode }) {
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

// ============================================
// 4. 創建自定義 Hook（推薦）
// 封裝 useContext 的使用，提供更好的錯誤處理
// ============================================
function useTheme() {
  const context = useContext(ThemeContext);
  
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  
  return context;
}

// ============================================
// 5. 消費 Context 的組件
// 類似 Angular 中注入服務的組件
// ============================================
function ThemeDisplay() {
  // 使用自定義 Hook 獲取 Context 值
  // 類似 Angular 的 constructor(private themeService: ThemeService)
  const { theme, toggleTheme } = useTheme();
  
  return (
    <div style={{
      padding: '20px',
      backgroundColor: theme === 'light' ? '#fff' : '#333',
      color: theme === 'light' ? '#000' : '#fff',
      border: '1px solid #ccc',
      borderRadius: '8px'
    }}>
      <h3>主題顯示組件</h3>
      <p>當前主題: {theme}</p>
      <button onClick={toggleTheme}>
        切換主題
      </button>
    </div>
  );
}

function ThemeButton() {
  // 另一個組件也使用同一個 Context
  const { theme, toggleTheme } = useTheme();
  
  return (
    <button
      onClick={toggleTheme}
      style={{
        padding: '10px 20px',
        backgroundColor: theme === 'light' ? '#007bff' : '#0056b3',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer'
      }}
    >
      切換主題（來自另一個組件）
    </button>
  );
}

// ============================================
// 6. 主應用組件
// 使用 Provider 包裝需要訪問 Context 的組件
// ============================================
function BasicContext() {
  return (
    <ThemeProvider>
      <div>
        <h1>Context API 基本範例</h1>
        <p>兩個組件共享同一個主題狀態</p>
        
        <ThemeDisplay />
        
        <div style={{ marginTop: '20px' }}>
          <ThemeButton />
        </div>
        
        <div style={{ marginTop: '20px', padding: '10px', background: '#f0f0f0' }}>
          <h3>說明：</h3>
          <ul>
            <li><strong>createContext</strong>：創建 Context（類似 @Injectable）</li>
            <li><strong>Provider</strong>：提供 Context 值（類似 Service）</li>
            <li><strong>useContext</strong>：消費 Context（類似依賴注入）</li>
            <li><strong>自定義 Hook</strong>：封裝 Context 使用邏輯</li>
          </ul>
          
          <h3>與 Angular 的對應：</h3>
          <ul>
            <li><code>@Injectable()</code> → <code>createContext</code></li>
            <li><code>providedIn: 'root'</code> → <code>Provider</code> 在根組件</li>
            <li><code>constructor(private service: Service)</code> → <code>useContext(Context)</code></li>
          </ul>
        </div>
      </div>
    </ThemeProvider>
  );
}

export default BasicContext;

// ============================================
// Angular 對應版本（參考）:
// ============================================
// // ThemeService
// @Injectable({ providedIn: 'root' })
// export class ThemeService {
//   private themeSubject = new BehaviorSubject<'light' | 'dark'>('light');
//   theme$ = this.themeSubject.asObservable();
//   
//   toggleTheme() {
//     const current = this.themeSubject.value;
//     this.themeSubject.next(current === 'light' ? 'dark' : 'light');
//   }
// }
//
// // ThemeDisplayComponent
// @Component({
//   selector: 'app-theme-display',
//   template: `
//     <div [class]="theme">
//       <h3>主題顯示組件</h3>
//       <p>當前主題: {{ theme }}</p>
//       <button (click)="themeService.toggleTheme()">切換主題</button>
//     </div>
//   `
// })
// export class ThemeDisplayComponent {
//   theme: 'light' | 'dark' = 'light';
//   
//   constructor(public themeService: ThemeService) {
//     this.themeService.theme$.subscribe(theme => {
//       this.theme = theme;
//     });
//   }
// }

