/**
 * React 19 use() Hook 範例
 * use() Hook 用於讀取 Promise 或 Context
 */

'use client';

import { use, createContext, useState } from 'react';

// ============================================
// 1. 使用 use() 讀取 Promise
// ============================================

// 模擬 API 呼叫
function fetchUserData(userId: string): Promise<{ id: string; name: string; email: string }> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        id: userId,
        name: '張三',
        email: 'zhang@example.com'
      });
    }, 1000);
  });
}

function UserProfile({ userPromise }: { userPromise: Promise<{ id: string; name: string; email: string }> }) {
  // use() Hook 用於讀取 Promise
  // 類似 await，但可以在組件中使用
  const user = use(userPromise);
  
  return (
    <div style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px' }}>
      <h3>用戶資料</h3>
      <p>ID: {user.id}</p>
      <p>姓名: {user.name}</p>
      <p>Email: {user.email}</p>
    </div>
  );
}

// ============================================
// 2. 使用 use() 讀取 Context
// ============================================

interface ThemeContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | null>(null);

function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  
  return (
    <ThemeContext.Provider value={{
      theme,
      toggleTheme: () => setTheme(prev => prev === 'light' ? 'dark' : 'light')
    }}>
      {children}
    </ThemeContext.Provider>
  );
}

function ThemeDisplay() {
  // use() Hook 也可以用於讀取 Context
  // 不需要 useContext，直接使用 use()
  const { theme, toggleTheme } = use(ThemeContext);
  
  return (
    <div style={{
      padding: '15px',
      backgroundColor: theme === 'light' ? '#fff' : '#333',
      color: theme === 'light' ? '#000' : '#fff',
      border: '1px solid #ccc',
      borderRadius: '8px'
    }}>
      <h3>主題顯示</h3>
      <p>當前主題: {theme}</p>
      <button onClick={toggleTheme}>切換主題</button>
    </div>
  );
}

// ============================================
// 3. 錯誤處理
// ============================================
function ErrorBoundary({ children }: { children: React.ReactNode }) {
  return (
    <div>
      {children}
    </div>
  );
}

function UseHookExample() {
  const [userId, setUserId] = useState('1');
  
  // 創建 Promise（每次 userId 變化時創建新的 Promise）
  const userPromise = fetchUserData(userId);
  
  return (
    <ThemeProvider>
      <div>
        <h2>React 19 use() Hook 範例</h2>
        
        <div style={{ padding: '10px', background: '#fff3cd', marginBottom: '20px' }}>
          <p style={{ margin: 0, fontSize: '12px' }}>
            ⚠️ 注意：use() Hook 是 React 19 的新特性
          </p>
          <p style={{ margin: '5px 0 0 0', fontSize: '12px' }}>
            use() 可以在組件中讀取 Promise 或 Context，無需 await 或 useContext
          </p>
        </div>
        
        <section>
          <h3>1. 使用 use() 讀取 Promise</h3>
          <div style={{ marginBottom: '10px' }}>
            <label>
              用戶 ID:
              <input
                type="text"
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
                style={{ marginLeft: '10px', padding: '5px' }}
              />
            </label>
          </div>
          
          {/* 使用 Suspense 處理載入狀態 */}
          <ErrorBoundary>
            <UserProfile userPromise={userPromise} />
          </ErrorBoundary>
        </section>
        
        <hr />
        
        <section>
          <h3>2. 使用 use() 讀取 Context</h3>
          <ThemeDisplay />
        </section>
        
        <div style={{ marginTop: '20px', padding: '10px', background: '#f0f0f0' }}>
          <h3>use() Hook 特點：</h3>
          <ul>
            <li><strong>讀取 Promise</strong>：可以在組件中直接讀取 Promise，無需 async/await</li>
            <li><strong>讀取 Context</strong>：可以替代 useContext</li>
            <li><strong>條件使用</strong>：可以在條件語句中使用</li>
            <li><strong>錯誤處理</strong>：需要配合 Error Boundary</li>
          </ul>
          
          <h3>使用場景：</h3>
          <ul>
            <li>讀取異步資料（配合 Suspense）</li>
            <li>讀取 Context（替代 useContext）</li>
            <li>條件性讀取 Promise 或 Context</li>
          </ul>
          
          <h3>注意事項：</h3>
          <ul>
            <li>必須在組件或 Hook 中使用</li>
            <li>讀取 Promise 時需要 Suspense 和 Error Boundary</li>
            <li>Promise 應該在組件外部創建或使用 useMemo 記憶化</li>
          </ul>
        </div>
      </div>
    </ThemeProvider>
  );
}

export default UseHookExample;

