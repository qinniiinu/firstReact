# 模組 7: 路由導航

## 學習目標

本模組將幫助你理解 React Router 的使用方式，並透過與 Angular Router 的對比來掌握 React 的路由導航機制。

## React Router vs Angular Router

### 1. 基本概念

**Angular:**
- 內建路由系統
- 使用 `RouterModule` 和 `Routes` 配置
- 使用 `<router-outlet>` 顯示路由組件

**React:**
- 需要安裝 `react-router-dom`
- 使用 `<BrowserRouter>` 和 `<Routes>` 配置
- 使用 `<Outlet>` 顯示路由組件

### 2. 安裝

```bash
npm install react-router-dom
```

## 基本路由設置

### Angular 路由配置

```typescript
// app-routing.module.ts
const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  { path: 'contact', component: ContactComponent }
];
```

### React Router 配置

```typescript
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}
```

## 路由導航

### Angular 導航

```html
<!-- 模板中 -->
<a routerLink="/about">關於</a>
<a [routerLink]="['/user', userId]">用戶</a>

<!-- 組件中 -->
this.router.navigate(['/about']);
this.router.navigate(['/user', userId]);
```

### React Router 導航

```tsx
import { Link, useNavigate } from 'react-router-dom';

// 模板中（Link 組件）
<Link to="/about">關於</Link>
<Link to={`/user/${userId}`}>用戶</Link>

// 組件中（useNavigate Hook）
const navigate = useNavigate();
navigate('/about');
navigate(`/user/${userId}`);
```

## 路由參數

### Angular 路由參數

```typescript
// 路由配置
{ path: 'user/:id', component: UserComponent }

// 組件中獲取
this.route.params.subscribe(params => {
  const id = params['id'];
});
```

### React Router 路由參數

```tsx
// 路由配置
<Route path="/user/:id" element={<User />} />

// 組件中獲取
import { useParams } from 'react-router-dom';

function User() {
  const { id } = useParams<{ id: string }>();
  return <div>User ID: {id}</div>;
}
```

## 查詢參數

### Angular 查詢參數

```typescript
// 導航
this.router.navigate(['/search'], { queryParams: { q: 'react' } });

// 獲取
this.route.queryParams.subscribe(params => {
  const q = params['q'];
});
```

### React Router 查詢參數

```tsx
// 導航
import { useNavigate, useSearchParams } from 'react-router-dom';

const navigate = useNavigate();
navigate('/search?q=react');

// 獲取
const [searchParams] = useSearchParams();
const q = searchParams.get('q');
```

## 巢狀路由

### Angular 巢狀路由

```typescript
{
  path: 'products',
  component: ProductsComponent,
  children: [
    { path: '', component: ProductListComponent },
    { path: ':id', component: ProductDetailComponent }
  ]
}
```

### React Router 巢狀路由

```tsx
<Route path="/products" element={<Products />}>
  <Route index element={<ProductList />} />
  <Route path=":id" element={<ProductDetail />} />
</Route>

// Products 組件中使用 Outlet
function Products() {
  return (
    <div>
      <h1>Products</h1>
      <Outlet /> {/* 類似 Angular 的 <router-outlet> */}
    </div>
  );
}
```

## 路由守衛

### Angular 路由守衛

```typescript
@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(): boolean {
    return this.authService.isAuthenticated();
  }
}

// 路由配置
{ path: 'admin', component: AdminComponent, canActivate: [AuthGuard] }
```

### React Router 路由守衛

```tsx
// 使用組件實現
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const isAuthenticated = useAuth(); // 自定義 Hook
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return <>{children}</>;
}

// 使用
<Route
  path="/admin"
  element={
    <ProtectedRoute>
      <Admin />
    </ProtectedRoute>
  }
/>
```

## 程式化導航

### Angular 程式化導航

```typescript
// 導航
this.router.navigate(['/about']);

// 帶參數
this.router.navigate(['/user', userId]);

// 相對導航
this.router.navigate(['../'], { relativeTo: this.route });
```

### React Router 程式化導航

```tsx
import { useNavigate } from 'react-router-dom';

function Component() {
  const navigate = useNavigate();
  
  // 導航
  navigate('/about');
  
  // 帶狀態
  navigate('/about', { state: { from: 'home' } });
  
  // 替換歷史記錄
  navigate('/about', { replace: true });
  
  // 返回
  navigate(-1);
}
```

## 活動路由

### Angular 活動路由

```html
<a routerLink="/about" routerLinkActive="active">關於</a>
```

### React Router 活動路由

```tsx
import { NavLink } from 'react-router-dom';

<NavLink to="/about" className={({ isActive }) => isActive ? 'active' : ''}>
  關於
</NavLink>
```

## 與 Angular 的對應關係

| Angular | React Router | 說明 |
|---------|--------------|------|
| `RouterModule` | `BrowserRouter` | 路由提供者 |
| `Routes` | `Routes` + `Route` | 路由配置 |
| `<router-outlet>` | `<Outlet>` | 路由出口 |
| `routerLink` | `<Link>` | 導航連結 |
| `router.navigate()` | `useNavigate()` | 程式化導航 |
| `ActivatedRoute` | `useParams()` / `useSearchParams()` | 路由參數 |
| `CanActivate` | 自定義組件 | 路由守衛 |
| `routerLinkActive` | `NavLink` | 活動路由樣式 |

## 常見模式

### 1. 404 頁面

```tsx
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/about" element={<About />} />
  <Route path="*" element={<NotFound />} />
</Routes>
```

### 2. 重定向

```tsx
<Route path="/old" element={<Navigate to="/new" replace />} />
```

### 3. 懶加載

```tsx
import { lazy, Suspense } from 'react';

const LazyComponent = lazy(() => import('./LazyComponent'));

<Route
  path="/lazy"
  element={
    <Suspense fallback={<div>載入中...</div>}>
      <LazyComponent />
    </Suspense>
  }
/>
```

## 最佳實踐

1. **使用 TypeScript**：為路由參數定義類型
2. **路由守衛**：保護需要認證的路由
3. **懶加載**：使用 `lazy` 和 `Suspense` 優化載入
4. **錯誤處理**：提供 404 頁面
5. **導航狀態**：使用 `NavLink` 顯示活動狀態

## 常見錯誤

1. **忘記 BrowserRouter**：
   ```tsx
   // ❌ 錯誤：缺少 BrowserRouter
   <Routes>...</Routes>
   
   // ✅ 正確
   <BrowserRouter>
     <Routes>...</Routes>
   </BrowserRouter>
   ```

2. **錯誤的路徑匹配**：
   ```tsx
   // ❌ 錯誤：路徑需要以 / 開頭
   <Route path="about" element={<About />} />
   
   // ✅ 正確
   <Route path="/about" element={<About />} />
   ```

3. **忘記 Outlet**：
   ```tsx
   // ❌ 錯誤：巢狀路由不會顯示
   function Parent() {
     return <div>Parent</div>;
   }
   
   // ✅ 正確
   function Parent() {
     return (
       <div>
         <div>Parent</div>
         <Outlet />
       </div>
     );
   }
   ```

## 下一步

完成本模組後，請繼續學習：
- 模組 8: Context API 與狀態管理
- 模組 9: 效能優化

