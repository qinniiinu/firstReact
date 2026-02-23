/**
 * React Router 程式化導航範例
 * 對比 Angular 的 Router.navigate()
 */

import { BrowserRouter, Routes, Route, useNavigate, useLocation } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();
  const location = useLocation();
  
  return (
    <div>
      <h2>首頁</h2>
      <p>當前路徑: {location.pathname}</p>
      
      <div style={{ marginTop: '20px' }}>
        <h3>程式化導航範例：</h3>
        
        {/* 基本導航 */}
        <button onClick={() => navigate('/about')}>
          導航到關於頁面
        </button>
        
        {/* 帶狀態的導航 */}
        <button onClick={() => navigate('/contact', { state: { from: 'home' } })}>
          導航到聯絡頁面（帶狀態）
        </button>
        
        {/* 替換歷史記錄 */}
        <button onClick={() => navigate('/about', { replace: true })}>
          替換當前歷史記錄
        </button>
        
        {/* 相對導航 */}
        <button onClick={() => navigate('../')}>
          返回上一層
        </button>
        
        {/* 前進/後退 */}
        <button onClick={() => navigate(-1)}>
          返回上一頁
        </button>
        <button onClick={() => navigate(1)}>
          前進一頁
        </button>
      </div>
    </div>
  );
}

function About() {
  const navigate = useNavigate();
  const location = useLocation();
  
  // 獲取導航時傳遞的狀態
  const state = location.state as { from?: string } | null;
  
  return (
    <div>
      <h2>關於頁面</h2>
      {state?.from && <p>來自: {state.from}</p>}
      <button onClick={() => navigate('/')}>返回首頁</button>
    </div>
  );
}

function Contact() {
  const navigate = useNavigate();
  const location = useLocation();
  
  const state = location.state as { from?: string } | null;
  
  return (
    <div>
      <h2>聯絡頁面</h2>
      {state?.from && <p>來自: {state.from}</p>}
      <button onClick={() => navigate('/')}>返回首頁</button>
    </div>
  );
}

// 表單提交後導航範例
function LoginForm() {
  const navigate = useNavigate();
  
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // 模擬登入邏輯
    const formData = new FormData(e.currentTarget);
    const username = formData.get('username') as string;
    
    if (username) {
      // 登入成功後導航
      navigate('/dashboard', { replace: true });
    }
  };
  
  return (
    <div>
      <h2>登入</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="username"
          placeholder="使用者名稱"
          required
          style={{ marginBottom: '10px', padding: '5px', display: 'block' }}
        />
        <button type="submit">登入</button>
      </form>
    </div>
  );
}

function Dashboard() {
  const navigate = useNavigate();
  
  const handleLogout = () => {
    // 登出後導航到登入頁
    navigate('/login', { replace: true });
  };
  
  return (
    <div>
      <h2>儀表板</h2>
      <p>歡迎來到儀表板</p>
      <button onClick={handleLogout}>登出</button>
    </div>
  );
}

// 主應用組件
function ProgrammaticNavigation() {
  return (
    <BrowserRouter>
      <div>
        <h1>程式化導航範例</h1>
        <nav style={{ borderBottom: '1px solid #ccc', padding: '10px', marginBottom: '20px' }}>
          <a href="/" onClick={(e) => { e.preventDefault(); window.history.pushState({}, '', '/'); window.location.reload(); }}>首頁</a>
        </nav>
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<LoginForm />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default ProgrammaticNavigation;

// ============================================
// Angular 對應版本（參考）:
// ============================================
// export class HomeComponent {
//   constructor(private router: Router) {}
//   
//   navigateToAbout() {
//     // 基本導航
//     this.router.navigate(['/about']);
//     
//     // 帶查詢參數
//     this.router.navigate(['/about'], { queryParams: { id: 1 } });
//     
//     // 相對導航
//     this.router.navigate(['../'], { relativeTo: this.route });
//     
//     // 替換歷史記錄
//     this.router.navigate(['/about'], { replaceUrl: true });
//   }
// }

