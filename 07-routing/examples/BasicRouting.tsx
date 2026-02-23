/**
 * React Router 基本路由範例
 * 對比 Angular Router
 */

import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

// 頁面組件
function Home() {
  return (
    <div>
      <h2>首頁</h2>
      <p>歡迎來到首頁</p>
    </div>
  );
}

function About() {
  return (
    <div>
      <h2>關於我們</h2>
      <p>這是關於頁面</p>
    </div>
  );
}

function Contact() {
  return (
    <div>
      <h2>聯絡我們</h2>
      <p>這是聯絡頁面</p>
    </div>
  );
}

function NotFound() {
  return (
    <div>
      <h2>404 - 頁面不存在</h2>
      <p>抱歉，找不到您要的頁面</p>
    </div>
  );
}

// 導航組件
function Navigation() {
  return (
    <nav style={{ borderBottom: '1px solid #ccc', padding: '10px', marginBottom: '20px' }}>
      <Link to="/" style={{ marginRight: '10px', textDecoration: 'none' }}>
        首頁
      </Link>
      <Link to="/about" style={{ marginRight: '10px', textDecoration: 'none' }}>
        關於
      </Link>
      <Link to="/contact" style={{ marginRight: '10px', textDecoration: 'none' }}>
        聯絡
      </Link>
    </nav>
  );
}

// 主應用組件
function BasicRouting() {
  return (
    <BrowserRouter>
      <div>
        <h1>React Router 基本路由範例</h1>
        <Navigation />
        
        <Routes>
          {/* 基本路由 */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          
          {/* 404 路由（必須放在最後） */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default BasicRouting;

// ============================================
// Angular 對應版本（參考）:
// ============================================
// // app-routing.module.ts
// const routes: Routes = [
//   { path: '', component: HomeComponent },
//   { path: 'about', component: AboutComponent },
//   { path: 'contact', component: ContactComponent },
//   { path: '**', component: NotFoundComponent }
// ];
//
// // app.component.html
// <nav>
//   <a routerLink="/">首頁</a>
//   <a routerLink="/about">關於</a>
//   <a routerLink="/contact">聯絡</a>
// </nav>
// <router-outlet></router-outlet>

