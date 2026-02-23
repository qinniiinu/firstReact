/**
 * React 19 表單 Hooks 範例
 * useFormState 和 useFormStatus
 * 
 * 注意：這些是 React 19 的新特性，需要 React 19 版本
 */

'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { useState } from 'react';

// ============================================
// Server Action（模擬）
// 在實際應用中，這應該是 Server Action
// ============================================
async function submitForm(prevState: any, formData: FormData) {
  // 模擬異步操作
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  const email = formData.get('email') as string;
  const name = formData.get('name') as string;
  
  // 模擬驗證
  if (!email.includes('@')) {
    return { success: false, error: '請輸入有效的 Email' };
  }
  
  return { success: true, message: `表單提交成功！歡迎 ${name}` };
}

// ============================================
// SubmitButton 組件（使用 useFormStatus）
// ============================================
function SubmitButton() {
  // useFormStatus 必須在表單的子組件中使用
  const { pending } = useFormStatus();
  
  return (
    <button
      type="submit"
      disabled={pending}
      style={{
        padding: '10px 20px',
        backgroundColor: pending ? '#ccc' : '#007bff',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: pending ? 'not-allowed' : 'pointer'
      }}
    >
      {pending ? '提交中...' : '提交表單'}
    </button>
  );
}

// ============================================
// 主表單組件（使用 useFormState）
// ============================================
function React19FormHooks() {
  // useFormState 用於管理表單狀態和 Server Action
  // 第一個參數是 Server Action 函數
  // 第二個參數是初始狀態
  const [state, formAction] = useFormState(submitForm, { success: false, error: null, message: null });
  
  return (
    <div>
      <h2>React 19 表單 Hooks 範例</h2>
      
      <div style={{ padding: '10px', background: '#fff3cd', marginBottom: '20px' }}>
        <p style={{ margin: 0, fontSize: '12px' }}>
          ⚠️ 注意：這些是 React 19 的新特性，需要 React 19 版本和 Server Components 支援
        </p>
        <p style={{ margin: '5px 0 0 0', fontSize: '12px' }}>
          本範例為演示用途，實際使用需要 Next.js 13+ 或其他支援 Server Actions 的框架
        </p>
      </div>
      
      {/* 使用 formAction 作為表單的 action */}
      <form action={formAction}>
        <div style={{ marginBottom: '15px' }}>
          <label>
            名稱:
            <input
              type="text"
              name="name"
              required
              placeholder="輸入名稱"
              style={{ marginLeft: '10px', padding: '5px' }}
            />
          </label>
        </div>
        
        <div style={{ marginBottom: '15px' }}>
          <label>
            Email:
            <input
              type="email"
              name="email"
              required
              placeholder="輸入 Email"
              style={{ marginLeft: '10px', padding: '5px' }}
            />
          </label>
        </div>
        
        {/* 顯示狀態訊息 */}
        {state.error && (
          <div style={{ color: 'red', marginBottom: '10px' }}>
            {state.error}
          </div>
        )}
        
        {state.message && (
          <div style={{ color: 'green', marginBottom: '10px' }}>
            {state.message}
          </div>
        )}
        
        {/* 使用 SubmitButton 組件（內部使用 useFormStatus） */}
        <SubmitButton />
      </form>
      
      <div style={{ marginTop: '20px', padding: '10px', background: '#f0f0f0' }}>
        <h3>React 19 表單 Hooks 說明：</h3>
        
        <h4>useFormState</h4>
        <ul>
          <li>用於管理表單狀態和 Server Actions</li>
          <li>返回表單狀態和 formAction</li>
          <li>formAction 可以作為表單的 action 屬性</li>
          <li>自動處理表單提交狀態</li>
        </ul>
        
        <h4>useFormStatus</h4>
        <ul>
          <li>用於在表單的子組件中獲取提交狀態</li>
          <li>返回 <code>{`{ pending, data, method, action }`}</code></li>
          <li>必須在表單的子組件中使用</li>
          <li>用於顯示載入狀態、禁用按鈕等</li>
        </ul>
        
        <h4>優勢：</h4>
        <ul>
          <li>簡化表單狀態管理</li>
          <li>更好的 Server Components 整合</li>
          <li>自動處理異步提交</li>
          <li>減少樣板代碼</li>
        </ul>
      </div>
    </div>
  );
}

// ============================================
// 替代實現（不使用 Server Actions）
// 適用於客戶端表單處理
// ============================================
function ClientSideFormExample() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<{ success: boolean; message?: string; error?: string } | null>(null);
  
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setResult(null);
    
    const formData = new FormData(e.currentTarget);
    const email = formData.get('email') as string;
    const name = formData.get('name') as string;
    
    // 模擬 API 呼叫
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    if (!email.includes('@')) {
      setResult({ success: false, error: '請輸入有效的 Email' });
    } else {
      setResult({ success: true, message: `表單提交成功！歡迎 ${name}` });
    }
    
    setIsSubmitting(false);
  };
  
  return (
    <div style={{ marginTop: '40px', borderTop: '2px solid #ccc', paddingTop: '20px' }}>
      <h3>客戶端實現（不使用 Server Actions）</h3>
      
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label>
            名稱:
            <input
              type="text"
              name="name"
              required
              placeholder="輸入名稱"
              style={{ marginLeft: '10px', padding: '5px' }}
            />
          </label>
        </div>
        
        <div style={{ marginBottom: '15px' }}>
          <label>
            Email:
            <input
              type="email"
              name="email"
              required
              placeholder="輸入 Email"
              style={{ marginLeft: '10px', padding: '5px' }}
            />
          </label>
        </div>
        
        {result?.error && (
          <div style={{ color: 'red', marginBottom: '10px' }}>
            {result.error}
          </div>
        )}
        
        {result?.message && (
          <div style={{ color: 'green', marginBottom: '10px' }}>
            {result.message}
          </div>
        )}
        
        <button
          type="submit"
          disabled={isSubmitting}
          style={{
            padding: '10px 20px',
            backgroundColor: isSubmitting ? '#ccc' : '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: isSubmitting ? 'not-allowed' : 'pointer'
          }}
        >
          {isSubmitting ? '提交中...' : '提交表單'}
        </button>
      </form>
    </div>
  );
}

// 導出組合組件
export default function CombinedFormExample() {
  return (
    <>
      <React19FormHooks />
      <ClientSideFormExample />
    </>
  );
}

