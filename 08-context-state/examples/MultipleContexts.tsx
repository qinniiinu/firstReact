/**
 * 多個 Context 組合範例
 * 展示如何在應用中使用多個 Context
 */

import { createContext, useContext, useState, ReactNode } from 'react';

// ============================================
// Theme Context
// ============================================
interface ThemeContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | null>(null);

function ThemeProvider({ children }: { children: ReactNode }) {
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

function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
}

// ============================================
// Language Context
// ============================================
interface LanguageContextType {
  language: 'zh-TW' | 'en-US';
  setLanguage: (lang: 'zh-TW' | 'en-US') => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

const translations = {
  'zh-TW': {
    title: '多個 Context 範例',
    theme: '主題',
    language: '語言',
    welcome: '歡迎'
  },
  'en-US': {
    title: 'Multiple Contexts Example',
    theme: 'Theme',
    language: 'Language',
    welcome: 'Welcome'
  }
};

function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<'zh-TW' | 'en-US'>('zh-TW');
  
  const t = (key: string) => {
    return translations[language][key as keyof typeof translations['zh-TW']] || key;
  };
  
  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
}

// ============================================
// Auth Context
// ============================================
interface User {
  id: string;
  name: string;
}

interface AuthContextType {
  user: User | null;
  login: (name: string) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  
  const login = (name: string) => {
    setUser({ id: '1', name });
  };
  
  const logout = () => {
    setUser(null);
  };
  
  return (
    <AuthContext.Provider value={{
      user,
      login,
      logout,
      isAuthenticated: user !== null
    }}>
      {children}
    </AuthContext.Provider>
  );
}

function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}

// ============================================
// 使用多個 Context 的組件
// ============================================
function UserProfile() {
  const { user, logout, isAuthenticated } = useAuth();
  const { t } = useLanguage();
  const { theme } = useTheme();
  
  if (!isAuthenticated) {
    return <p>{t('welcome')}, 請先登入</p>;
  }
  
  return (
    <div style={{
      padding: '15px',
      backgroundColor: theme === 'light' ? '#f0f0f0' : '#444',
      borderRadius: '8px',
      marginBottom: '10px'
    }}>
      <p>{t('welcome')}, {user?.name}!</p>
      <button onClick={logout}>登出</button>
    </div>
  );
}

function SettingsPanel() {
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  
  return (
    <div style={{
      padding: '15px',
      border: '1px solid #ccc',
      borderRadius: '8px'
    }}>
      <h3>設定</h3>
      
      <div style={{ marginBottom: '10px' }}>
        <label>
          {t('theme')}:
          <button onClick={toggleTheme} style={{ marginLeft: '10px' }}>
            {theme === 'light' ? '🌞' : '🌙'} {theme}
          </button>
        </label>
      </div>
      
      <div>
        <label>
          {t('language')}:
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value as 'zh-TW' | 'en-US')}
            style={{ marginLeft: '10px', padding: '5px' }}
          >
            <option value="zh-TW">繁體中文</option>
            <option value="en-US">English</option>
          </select>
        </label>
      </div>
    </div>
  );
}

// ============================================
// 主應用組件
// 組合多個 Provider
// ============================================
function MultipleContexts() {
  const { login, isAuthenticated } = useAuth();
  const { t } = useLanguage();
  
  return (
    <div>
      <h1>{t('title')}</h1>
      
      {!isAuthenticated && (
        <div style={{ marginBottom: '20px' }}>
          <button onClick={() => login('使用者')}>登入</button>
        </div>
      )}
      
      <UserProfile />
      <SettingsPanel />
      
      <div style={{ marginTop: '20px', padding: '10px', background: '#f0f0f0' }}>
        <h3>說明：</h3>
        <ul>
          <li>應用使用了三個 Context：Theme、Language、Auth</li>
          <li>每個 Context 都有獨立的 Provider</li>
          <li>組件可以同時使用多個 Context</li>
          <li>Provider 可以嵌套，內層可以訪問外層的 Context</li>
        </ul>
        
        <h3>最佳實踐：</h3>
        <ul>
          <li>按功能拆分 Context，避免單一巨大的 Context</li>
          <li>使用自定義 Hook 封裝 Context 使用邏輯</li>
          <li>在 Provider 中處理錯誤情況</li>
        </ul>
      </div>
    </div>
  );
}

// 導出包裝了所有 Provider 的組件
export default function MultipleContextsApp() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <MultipleContexts />
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}

