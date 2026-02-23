/**
 * JSX 條件渲染範例
 * 對比 Angular 的 *ngIf 和 [ngSwitch]
 */

import { useState } from 'react';

function ConditionalRendering() {
  const [isVisible, setIsVisible] = useState(true);
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [user, setUser] = useState<{ name: string } | null>(null);
  
  return (
    <div>
      <h2>條件渲染範例</h2>
      
      {/* 1. 簡單條件渲染 - 使用 && */}
      {/* Angular: *ngIf="isVisible" */}
      <section>
        <h3>簡單條件渲染</h3>
        <button onClick={() => setIsVisible(!isVisible)}>
          {isVisible ? '隱藏' : '顯示'}
        </button>
        {isVisible && <p>這是可見的內容</p>}
      </section>
      
      <hr />
      
      {/* 2. 三元運算子 - if/else */}
      {/* Angular: *ngIf="condition; else elseBlock" */}
      <section>
        <h3>三元運算子</h3>
        {isVisible ? (
          <p>✅ 內容已顯示</p>
        ) : (
          <p>❌ 內容已隱藏</p>
        )}
      </section>
      
      <hr />
      
      {/* 3. 複雜條件邏輯 */}
      {/* Angular: 可以在模板中使用多個 *ngIf */}
      <section>
        <h3>複雜條件邏輯</h3>
        {(() => {
          if (status === 'loading') {
            return <div>⏳ 載入中...</div>;
          }
          if (status === 'success') {
            return <div>✅ 載入成功！</div>;
          }
          if (status === 'error') {
            return <div>❌ 載入失敗</div>;
          }
          return null;
        })()}
        
        <div style={{ marginTop: '10px' }}>
          <button onClick={() => setStatus('loading')}>載入中</button>
          <button onClick={() => setStatus('success')}>成功</button>
          <button onClick={() => setStatus('error')}>錯誤</button>
        </div>
      </section>
      
      <hr />
      
      {/* 4. 多條件渲染 */}
      {/* Angular: 可以使用多個 *ngIf 或 [ngSwitch] */}
      <section>
        <h3>多條件渲染（類似 ngSwitch）</h3>
        {status === 'loading' && <div>⏳ 載入中...</div>}
        {status === 'success' && <div>✅ 成功</div>}
        {status === 'error' && <div>❌ 錯誤</div>}
      </section>
      
      <hr />
      
      {/* 5. 條件渲染組件 */}
      {/* Angular: *ngIf 可以應用在任何元素上 */}
      <section>
        <h3>條件渲染組件</h3>
        {user ? (
          <div>
            <p>歡迎回來, {user.name}!</p>
            <button onClick={() => setUser(null)}>登出</button>
          </div>
        ) : (
          <div>
            <p>請先登入</p>
            <button onClick={() => setUser({ name: '使用者' })}>登入</button>
          </div>
        )}
      </section>
      
      <hr />
      
      {/* 6. 使用 Fragment 避免額外 DOM */}
      {/* Angular: <ng-container> 類似功能 */}
      <section>
        <h3>使用 Fragment（無額外 DOM）</h3>
        {isVisible && (
          <>
            <p>第一段內容</p>
            <p>第二段內容</p>
            <p>第三段內容</p>
          </>
        )}
        {/* 等同於 Angular 的：
            <ng-container *ngIf="isVisible">
              <p>第一段內容</p>
              <p>第二段內容</p>
              <p>第三段內容</p>
            </ng-container>
        */}
      </section>
    </div>
  );
}

export default ConditionalRendering;

// ============================================
// Angular 對應版本（參考）:
// ============================================
// @Component({
//   selector: 'app-conditional-rendering',
//   template: `
//     <div>
//       <h2>條件渲染範例</h2>
//       
//       <!-- 1. 簡單條件渲染 -->
//       <section>
//         <h3>簡單條件渲染</h3>
//         <button (click)="isVisible = !isVisible">
//           {{ isVisible ? '隱藏' : '顯示' }}
//         </button>
//         <p *ngIf="isVisible">這是可見的內容</p>
//       </section>
//       
//       <hr />
//       
//       <!-- 2. if/else -->
//       <section>
//         <h3>if/else</h3>
//         <p *ngIf="isVisible; else elseBlock">✅ 內容已顯示</p>
//         <ng-template #elseBlock>
//           <p>❌ 內容已隱藏</p>
//         </ng-template>
//       </section>
//       
//       <hr />
//       
//       <!-- 3. ngSwitch -->
//       <section>
//         <h3>ngSwitch</h3>
//         <div [ngSwitch]="status">
//           <div *ngSwitchCase="'loading'">⏳ 載入中...</div>
//           <div *ngSwitchCase="'success'">✅ 載入成功！</div>
//           <div *ngSwitchCase="'error'">❌ 載入失敗</div>
//         </div>
//         
//         <div style="margin-top: 10px">
//           <button (click)="status = 'loading'">載入中</button>
//           <button (click)="status = 'success'">成功</button>
//           <button (click)="status = 'error'">錯誤</button>
//         </div>
//       </section>
//       
//       <hr />
//       
//       <!-- 4. 條件渲染組件 -->
//       <section>
//         <h3>條件渲染組件</h3>
//         <div *ngIf="user; else loginBlock">
//           <p>歡迎回來, {{ user.name }}!</p>
//           <button (click)="user = null">登出</button>
//         </div>
//         <ng-template #loginBlock>
//           <div>
//             <p>請先登入</p>
//             <button (click)="user = {name: '使用者'}">登入</button>
//           </div>
//         </ng-template>
//       </section>
//     </div>
//   `
// })
// export class ConditionalRenderingComponent {
//   isVisible = true;
//   status: 'loading' | 'success' | 'error' = 'loading';
//   user: { name: string } | null = null;
// }

