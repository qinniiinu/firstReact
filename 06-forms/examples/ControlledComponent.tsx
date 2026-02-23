/**
 * 受控組件範例
 * 對比 Angular 的 [(ngModel)] 雙向綁定
 */

import { useState } from 'react';

function ControlledComponent() {
  // 單一欄位狀態
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  
  // 物件狀態（推薦用於多欄位表單）
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    confirmPassword: ''
  });
  
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('表單資料:', { name, email, message, ...formData });
    alert('表單已提交！');
  };
  
  const handleFormDataChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  return (
    <div>
      <h2>受控組件範例</h2>
      
      <form onSubmit={handleSubmit}>
        {/* 基本文字輸入 */}
        <section>
          <h3>基本輸入欄位</h3>
          <div style={{ marginBottom: '10px' }}>
            <label>
              名稱:
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="輸入名稱"
                style={{ marginLeft: '10px', padding: '5px' }}
              />
            </label>
            <p>當前值: {name || '（空）'}</p>
          </div>
          
          <div style={{ marginBottom: '10px' }}>
            <label>
              Email:
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="輸入 Email"
                style={{ marginLeft: '10px', padding: '5px' }}
              />
            </label>
            <p>當前值: {email || '（空）'}</p>
          </div>
          
          <div style={{ marginBottom: '10px' }}>
            <label>
              訊息:
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="輸入訊息"
                style={{ marginLeft: '10px', padding: '5px', width: '200px', height: '60px' }}
              />
            </label>
            <p>當前值: {message || '（空）'}</p>
          </div>
        </section>
        
        <hr />
        
        {/* 使用物件狀態管理多個欄位 */}
        <section>
          <h3>多欄位表單（物件狀態）</h3>
          <div style={{ marginBottom: '10px' }}>
            <label>
              使用者名稱:
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleFormDataChange}
                placeholder="輸入使用者名稱"
                style={{ marginLeft: '10px', padding: '5px' }}
              />
            </label>
          </div>
          
          <div style={{ marginBottom: '10px' }}>
            <label>
              密碼:
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleFormDataChange}
                placeholder="輸入密碼"
                style={{ marginLeft: '10px', padding: '5px' }}
              />
            </label>
          </div>
          
          <div style={{ marginBottom: '10px' }}>
            <label>
              確認密碼:
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleFormDataChange}
                placeholder="再次輸入密碼"
                style={{ marginLeft: '10px', padding: '5px' }}
              />
            </label>
          </div>
          
          <div style={{ padding: '10px', background: '#f0f0f0', fontSize: '12px' }}>
            <p>表單資料物件:</p>
            <pre>{JSON.stringify(formData, null, 2)}</pre>
          </div>
        </section>
        
        <hr />
        
        <button type="submit" style={{ padding: '10px 20px', marginTop: '10px' }}>
          提交表單
        </button>
      </form>
      
      <div style={{ marginTop: '20px', padding: '10px', background: '#e6f3ff' }}>
        <h3>受控組件特點：</h3>
        <ul>
          <li>✅ 表單值由 React 狀態控制</li>
          <li>✅ 每次輸入都會更新狀態並觸發重新渲染</li>
          <li>✅ 可以即時驗證和處理輸入</li>
          <li>✅ 完全控制表單行為</li>
        </ul>
        
        <h3>與 Angular 的對應：</h3>
        <ul>
          <li><code>[(ngModel)]="name"</code> → <code>value={name} onChange={(e) => setName(e.target.value)}</code></li>
          <li>Angular 的雙向綁定 → React 的單向資料流 + 事件處理</li>
        </ul>
      </div>
    </div>
  );
}

export default ControlledComponent;

// ============================================
// Angular 對應版本（參考）:
// ============================================
// @Component({
//   selector: 'app-controlled',
//   template: `
//     <form (ngSubmit)="handleSubmit()">
//       <label>
//         名稱:
//         <input type="text" [(ngModel)]="name" name="name" />
//       </label>
//       <p>當前值: {{ name || '（空）' }}</p>
//       
//       <label>
//         Email:
//         <input type="email" [(ngModel)]="email" name="email" />
//       </label>
//       <p>當前值: {{ email || '（空）' }}</p>
//       
//       <button type="submit">提交表單</button>
//     </form>
//   `
// })
// export class ControlledComponent {
//   name = '';
//   email = '';
//   
//   handleSubmit() {
//     console.log('表單資料:', { name: this.name, email: this.email });
//   }
// }

