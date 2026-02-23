/**
 * React Router 路由參數範例
 * 對比 Angular 的 ActivatedRoute
 */

import { BrowserRouter, Routes, Route, Link, useParams, useNavigate } from 'react-router-dom';

// 用戶列表頁面
function UserList() {
  const users = [
    { id: '1', name: '張三' },
    { id: '2', name: '李四' },
    { id: '3', name: '王五' }
  ];
  
  return (
    <div>
      <h2>用戶列表</h2>
      <ul>
        {users.map(user => (
          <li key={user.id}>
            <Link to={`/user/${user.id}`}>{user.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

// 用戶詳情頁面（使用路由參數）
function UserDetail() {
  // 使用 useParams 獲取路由參數
  // 類似 Angular 的 this.route.params
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  // 模擬用戶資料
  const users: Record<string, { name: string; email: string }> = {
    '1': { name: '張三', email: 'zhang@example.com' },
    '2': { name: '李四', email: 'li@example.com' },
    '3': { name: '王五', email: 'wang@example.com' }
  };
  
  const user = id ? users[id] : null;
  
  if (!user) {
    return (
      <div>
        <p>用戶不存在</p>
        <button onClick={() => navigate('/users')}>返回列表</button>
      </div>
    );
  }
  
  return (
    <div>
      <h2>用戶詳情</h2>
      <p>用戶 ID: {id}</p>
      <p>姓名: {user.name}</p>
      <p>Email: {user.email}</p>
      <button onClick={() => navigate('/users')}>返回列表</button>
      <button onClick={() => navigate(-1)}>返回上一頁</button>
    </div>
  );
}

// 產品詳情頁面（多個參數）
function ProductDetail() {
  const { category, id } = useParams<{ category: string; id: string }>();
  
  return (
    <div>
      <h2>產品詳情</h2>
      <p>分類: {category}</p>
      <p>產品 ID: {id}</p>
      <Link to="/products">返回產品列表</Link>
    </div>
  );
}

// 主應用組件
function RouteParams() {
  return (
    <BrowserRouter>
      <div>
        <h1>路由參數範例</h1>
        <nav style={{ borderBottom: '1px solid #ccc', padding: '10px', marginBottom: '20px' }}>
          <Link to="/users" style={{ marginRight: '10px' }}>用戶列表</Link>
          <Link to="/products" style={{ marginRight: '10px' }}>產品列表</Link>
        </nav>
        
        <Routes>
          <Route path="/users" element={<UserList />} />
          <Route path="/user/:id" element={<UserDetail />} />
          <Route path="/products" element={<div><h2>產品列表</h2><Link to="/products/electronics/123">查看產品</Link></div>} />
          <Route path="/products/:category/:id" element={<ProductDetail />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default RouteParams;

// ============================================
// Angular 對應版本（參考）:
// ============================================
// // 路由配置
// const routes: Routes = [
//   { path: 'users', component: UserListComponent },
//   { path: 'user/:id', component: UserDetailComponent },
//   { path: 'products/:category/:id', component: ProductDetailComponent }
// ];
//
// // UserDetailComponent
// export class UserDetailComponent implements OnInit {
//   id: string | null = null;
//   
//   constructor(private route: ActivatedRoute) {}
//   
//   ngOnInit() {
//     this.route.params.subscribe(params => {
//       this.id = params['id'];
//     });
//   }
// }

