/**
 * 代碼分割範例
 * 對比 Angular 的 Lazy Loading
 */

import { lazy, Suspense, useState } from 'react';

// ============================================
// 方式 1: React.lazy 基本用法
// ============================================

// 懶加載的組件（這些組件會被分割到單獨的 chunk）
const LazyHome = lazy(() => import('./LazyComponents').then(module => ({ default: module.LazyHome })));
const LazyAbout = lazy(() => import('./LazyComponents').then(module => ({ default: module.LazyAbout })));
const LazyContact = lazy(() => import('./LazyComponents').then(module => ({ default: module.LazyContact })));

// ============================================
// 方式 2: 條件懶加載
// ============================================
function CodeSplitting() {
  const [showLazy, setShowLazy] = useState(false);
  
  return (
    <div>
      <h2>代碼分割範例</h2>
      
      <section>
        <h3>基本懶加載</h3>
        <p>這些組件只有在需要時才會載入</p>
        
        <nav style={{ marginBottom: '20px' }}>
          <button onClick={() => setShowLazy('home')} style={{ marginRight: '10px' }}>
            載入首頁組件
          </button>
          <button onClick={() => setShowLazy('about')} style={{ marginRight: '10px' }}>
            載入關於組件
          </button>
          <button onClick={() => setShowLazy('contact')} style={{ marginRight: '10px' }}>
            載入聯絡組件
          </button>
          <button onClick={() => setShowLazy(false)}>
            隱藏
          </button>
        </nav>
        
        {/* Suspense 用於處理載入狀態 */}
        <Suspense fallback={<div style={{ padding: '20px', border: '1px solid #ccc' }}>載入組件中...</div>}>
          {showLazy === 'home' && <LazyHome />}
          {showLazy === 'about' && <LazyAbout />}
          {showLazy === 'contact' && <LazyContact />}
        </Suspense>
      </section>
      
      <div style={{ marginTop: '20px', padding: '10px', background: '#f0f0f0' }}>
        <h3>代碼分割的好處：</h3>
        <ul>
          <li><strong>減少初始載入時間</strong>：只載入當前需要的代碼</li>
          <li><strong>按需載入</strong>：用戶訪問時才載入對應組件</li>
          <li><strong>更好的快取</strong>：未變化的代碼可以單獨快取</li>
          <li><strong>提升效能</strong>：特別適合大型應用</li>
        </ul>
        
        <h3>使用場景：</h3>
        <ul>
          <li><strong>路由級分割</strong>：每個路由對應一個 chunk</li>
          <li><strong>功能模組分割</strong>：大型功能模組單獨載入</li>
          <li><strong>第三方庫分割</strong>：大型第三方庫單獨載入</li>
        </ul>
        
        <h3>與 Angular 的對應：</h3>
        <ul>
          <li><code>loadChildren</code> → <code>React.lazy</code></li>
          <li>Angular 路由懶加載 → React 組件懶加載</li>
          <li><code>*ngIf</code> + 動態導入 → <code>Suspense</code> + <code>lazy</code></li>
        </ul>
        
        <h3>注意事項：</h3>
        <ul>
          <li>必須使用 <code>Suspense</code> 包裹懶加載組件</li>
          <li>提供適當的 fallback UI</li>
          <li>確保動態導入的路徑正確</li>
          <li>考慮載入錯誤處理</li>
        </ul>
      </div>
    </div>
  );
}

export default CodeSplitting;

// ============================================
// 懶加載的組件（實際應該在單獨的文件中）
// ============================================
// 這些組件會被分割到單獨的 chunk
export function LazyHome() {
  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h3>懶加載的首頁組件</h3>
      <p>這個組件是通過 React.lazy 動態載入的</p>
      <p>打開瀏覽器的 Network 標籤，可以看到單獨的 chunk 文件</p>
    </div>
  );
}

export function LazyAbout() {
  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h3>懶加載的關於組件</h3>
      <p>這個組件是通過 React.lazy 動態載入的</p>
    </div>
  );
}

export function LazyContact() {
  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h3>懶加載的聯絡組件</h3>
      <p>這個組件是通過 React.lazy 動態載入的</p>
    </div>
  );
}

// ============================================
// Angular 對應版本（參考）:
// ============================================
// // 路由配置
// const routes: Routes = [
//   {
//     path: 'home',
//     loadChildren: () => import('./home/home.module').then(m => m.HomeModule)
//   },
//   {
//     path: 'about',
//     loadChildren: () => import('./about/about.module').then(m => m.AboutModule)
//   }
// ];
//
// // Angular 的路由懶加載會在路由激活時載入對應模組
// // React 的 lazy 會在組件渲染時載入對應組件

