/**
 * 自定義 Hook：本地儲存
 * 對比 Angular 的服務或 localStorage 直接使用
 */

import { useState, useEffect, useCallback } from 'react';

function useLocalStorage<T>(key: string, initialValue: T) {
  // 讀取初始值（從 localStorage 或使用初始值）
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`讀取 localStorage 失敗 (${key}):`, error);
      return initialValue;
    }
  });
  
  // 更新值的函數
  const setValue = useCallback((value: T | ((val: T) => T)) => {
    try {
      // 支援函數式更新
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      
      // 更新狀態
      setStoredValue(valueToStore);
      
      // 儲存到 localStorage
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(`儲存到 localStorage 失敗 (${key}):`, error);
    }
  }, [key, storedValue]);
  
  return [storedValue, setValue] as const;
}

export default useLocalStorage;

// ============================================
// Angular 對應版本（參考）:
// ============================================
// @Injectable({ providedIn: 'root' })
// export class LocalStorageService {
//   get<T>(key: string): T | null {
//     try {
//       const item = localStorage.getItem(key);
//       return item ? JSON.parse(item) : null;
//     } catch (error) {
//       console.error(`讀取失敗:`, error);
//       return null;
//     }
//   }
//   
//   set<T>(key: string, value: T): void {
//     try {
//       localStorage.setItem(key, JSON.stringify(value));
//     } catch (error) {
//       console.error(`儲存失敗:`, error);
//     }
//   }
// }

