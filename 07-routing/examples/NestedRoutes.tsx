/**
 * React Router 巢狀路由範例
 * 對比 Angular 的 children 路由
 */

import { BrowserRouter, Routes, Route, Link, Outlet, useParams } from 'react-router-dom';

// 產品布局組件（類似 Angular 的父組件）
function ProductsLayout() {
  return (
    <div>
      <h2>產品管理</h2>
      <nav style={{ borderBottom: '1px solid #ccc', padding: '10px', marginBottom: '20px' }}>
        <Link to="/products" style={{ marginRight: '10px' }}>產品列表</Link>
        <Link to="/products/new" style={{ marginRight: '10px' }}>新增產品</Link>
        <Link to="/products/categories" style={{ marginRight: '10px' }}>分類管理</Link>
      </nav>
      
      {/* Outlet 用於顯示子路由（類似 Angular 的 <router-outlet>） */}
      <Outlet />
    </div>
  );
}

// 產品列表（index route）
function ProductList() {
  const products = [
    { id: '1', name: '產品 A' },
    { id: '2', name: '產品 B' },
    { id: '3', name: '產品 C' }
  ];
  
  return (
    <div>
      <h3>產品列表</h3>
      <ul>
        {products.map(product => (
          <li key={product.id}>
            <Link to={`/products/${product.id}`}>{product.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

// 產品詳情
function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  
  return (
    <div>
      <h3>產品詳情</h3>
      <p>產品 ID: {id}</p>
      <Link to="/products">返回列表</Link>
    </div>
  );
}

// 新增產品頁面
function NewProduct() {
  return (
    <div>
      <h3>新增產品</h3>
      <p>這是新增產品頁面</p>
      <Link to="/products">返回列表</Link>
    </div>
  );
}

// 分類管理頁面
function Categories() {
  return (
    <div>
      <h3>分類管理</h3>
      <p>這是分類管理頁面</p>
      <Link to="/products">返回列表</Link>
    </div>
  );
}

// 主應用組件
function NestedRoutes() {
  return (
    <BrowserRouter>
      <div>
        <h1>巢狀路由範例</h1>
        <nav style={{ borderBottom: '1px solid #ccc', padding: '10px', marginBottom: '20px' }}>
          <Link to="/products" style={{ marginRight: '10px' }}>產品</Link>
        </nav>
        
        <Routes>
          {/* 巢狀路由：products 是父路由 */}
          <Route path="/products" element={<ProductsLayout />}>
            {/* index route：當路徑正好是 /products 時顯示 */}
            <Route index element={<ProductList />} />
            
            {/* 子路由 */}
            <Route path=":id" element={<ProductDetail />} />
            <Route path="new" element={<NewProduct />} />
            <Route path="categories" element={<Categories />} />
          </Route>
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default NestedRoutes;

// ============================================
// Angular 對應版本（參考）:
// ============================================
// // 路由配置
// const routes: Routes = [
//   {
//     path: 'products',
//     component: ProductsComponent,
//     children: [
//       { path: '', component: ProductListComponent },
//       { path: ':id', component: ProductDetailComponent },
//       { path: 'new', component: NewProductComponent },
//       { path: 'categories', component: CategoriesComponent }
//     ]
//   }
// ];
//
// // ProductsComponent
// @Component({
//   selector: 'app-products',
//   template: `
//     <h2>產品管理</h2>
//     <nav>
//       <a routerLink="/products">產品列表</a>
//       <a routerLink="/products/new">新增產品</a>
//     </nav>
//     <router-outlet></router-outlet>
//   `
// })
// export class ProductsComponent {}

