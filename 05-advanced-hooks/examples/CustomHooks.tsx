/**
 * 自定義 Hooks 範例
 * 對比 Angular 的 Service
 */

import { useState, useEffect, useCallback } from 'react';

// ============================================
// 自定義 Hook 1: useFetch（資料獲取）
// 類似 Angular 的 DataService
// ============================================
interface UseFetchResult<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
  refetch: () => void;
}

function useFetch<T>(url: string): UseFetchResult<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  
  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const result = await response.json();
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('未知錯誤'));
    } finally {
      setLoading(false);
    }
  }, [url]);
  
  useEffect(() => {
    fetchData();
  }, [fetchData]);
  
  return { data, loading, error, refetch: fetchData };
}

// ============================================
// 自定義 Hook 2: useLocalStorage（本地儲存）
// ============================================
function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(error);
      return initialValue;
    }
  });
  
  const setValue = useCallback((value: T | ((val: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(error);
    }
  }, [key, storedValue]);
  
  return [storedValue, setValue] as const;
}

// ============================================
// 自定義 Hook 3: useDebounce（防抖）
// ============================================
function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);
  
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);
    
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);
  
  return debouncedValue;
}

// ============================================
// 自定義 Hook 4: useToggle（切換布林值）
// ============================================
function useToggle(initialValue: boolean = false) {
  const [value, setValue] = useState(initialValue);
  
  const toggle = useCallback(() => {
    setValue(prev => !prev);
  }, []);
  
  const setTrue = useCallback(() => {
    setValue(true);
  }, []);
  
  const setFalse = useCallback(() => {
    setValue(false);
  }, []);
  
  return [value, { toggle, setTrue, setFalse }] as const;
}

// ============================================
// 使用範例組件
// ============================================
function CustomHooksExample() {
  // 使用 useFetch Hook
  const { data, loading, error, refetch } = useFetch<{ title: string }>(
    'https://jsonplaceholder.typicode.com/posts/1'
  );
  
  // 使用 useLocalStorage Hook
  const [name, setName] = useLocalStorage<string>('userName', '');
  
  // 使用 useDebounce Hook
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  
  // 使用 useToggle Hook
  const [isVisible, { toggle, setTrue, setFalse }] = useToggle(false);
  
  // 模擬搜尋效果
  useEffect(() => {
    if (debouncedSearchTerm) {
      console.log('搜尋:', debouncedSearchTerm);
    }
  }, [debouncedSearchTerm]);
  
  return (
    <div>
      <h2>自定義 Hooks 範例</h2>
      
      {/* useFetch 範例 */}
      <section>
        <h3>1. useFetch Hook（資料獲取）</h3>
        {loading && <p>載入中...</p>}
        {error && <p style={{ color: 'red' }}>錯誤: {error.message}</p>}
        {data && <p>標題: {data.title}</p>}
        <button onClick={refetch}>重新載入</button>
        <p style={{ fontSize: '12px', color: 'gray' }}>
          類似 Angular 的 DataService.getData()
        </p>
      </section>
      
      <hr />
      
      {/* useLocalStorage 範例 */}
      <section>
        <h3>2. useLocalStorage Hook（本地儲存）</h3>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="輸入名稱（會自動儲存）"
        />
        <p>儲存的名稱: {name || '（無）'}</p>
        <p style={{ fontSize: '12px', color: 'gray' }}>
          重新整理頁面後，名稱會保留
        </p>
      </section>
      
      <hr />
      
      {/* useDebounce 範例 */}
      <section>
        <h3>3. useDebounce Hook（防抖）</h3>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="輸入搜尋關鍵字"
        />
        <p>即時輸入: {searchTerm}</p>
        <p>防抖後的值: {debouncedSearchTerm}</p>
        <p style={{ fontSize: '12px', color: 'gray' }}>
          打開控制台查看，防抖後的值會在停止輸入 500ms 後更新
        </p>
      </section>
      
      <hr />
      
      {/* useToggle 範例 */}
      <section>
        <h3>4. useToggle Hook（切換布林值）</h3>
        <p>可見狀態: {isVisible ? '✅ 可見' : '❌ 隱藏'}</p>
        <button onClick={toggle}>切換</button>
        <button onClick={setTrue}>設為可見</button>
        <button onClick={setFalse}>設為隱藏</button>
      </section>
      
      <div style={{ marginTop: '20px', padding: '10px', background: '#f0f0f0' }}>
        <h3>自定義 Hooks 規則：</h3>
        <ul>
          <li><strong>命名規則</strong>：必須以 <code>use</code> 開頭</li>
          <li><strong>重用邏輯</strong>：可以在多個組件間重用</li>
          <li><strong>可以調用其他 Hooks</strong>：組合使用現有 Hooks</li>
          <li><strong>返回任意值</strong>：可以返回任何類型的值</li>
        </ul>
        
        <h3>與 Angular Service 的對應：</h3>
        <ul>
          <li><strong>Service</strong>：提供可重用的業務邏輯</li>
          <li><strong>自定義 Hook</strong>：提供可重用的狀態邏輯</li>
          <li><strong>依賴注入</strong>：Angular 使用 DI，React 使用 Hook 調用</li>
        </ul>
        
        <h3>優勢：</h3>
        <ul>
          <li>邏輯重用：避免重複代碼</li>
          <li>關注點分離：將邏輯從組件中分離</li>
          <li>易於測試：可以單獨測試 Hook 邏輯</li>
          <li>組合性：可以組合多個 Hooks</li>
        </ul>
      </div>
    </div>
  );
}

export default CustomHooksExample;

// ============================================
// Angular Service 對應版本（參考）:
// ============================================
// @Injectable({ providedIn: 'root' })
// export class DataService {
//   constructor(private http: HttpClient) {}
//   
//   getData(url: string): Observable<any> {
//     return this.http.get(url);
//   }
// }
//
// @Component({
//   selector: 'app-example',
//   template: `...`
// })
// export class ExampleComponent {
//   data$ = this.dataService.getData('/api/data');
//   
//   constructor(private dataService: DataService) {}
// }

