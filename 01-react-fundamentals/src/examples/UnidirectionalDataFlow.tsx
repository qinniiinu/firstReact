/**
 * React 單向資料流範例
 * 對比 Angular 的雙向綁定
 */

import { useState } from 'react';

// 子組件：接收 props（類似 Angular 的 @Input()）
interface ChildProps {
  value: string;
  onChange: (newValue: string) => void;
}

function ChildComponent({ value, onChange }: ChildProps) {
  return (
    <div>
      <label>
        子組件輸入框:
        <input
          type="text"
          value={value}
          // React: 單向資料流
          // 資料從父組件流向子組件（透過 value prop）
          // 事件從子組件流向父組件（透過 onChange 回調）
          onChange={(e) => onChange(e.target.value)}
        />
      </label>
      <p>當前值: {value}</p>
    </div>
  );
}

// 父組件：管理狀態並傳遞給子組件
function ParentComponent() {
  // 狀態在父組件中管理
  const [inputValue] = useState('');
  
  return (
    <div>
      <h2>單向資料流範例</h2>
      
      {/* 父組件的輸入框 */}
      <label>
        父組件輸入框:
        <input
          type="text"
          value={inputValue}
        />
      </label>
      
      {/* 將狀態和更新函數傳遞給子組件 */}
      {/* <ChildComponent
        value={inputValue}
      /> */}
      
      <div style={{ marginTop: '20px', padding: '10px', background: '#f0f0f0' }}>
        <h3>說明：</h3>
        <ul>
          <li>資料流向：父組件 → 子組件（透過 props）</li>
          <li>事件流向：子組件 → 父組件（透過回調函數）</li>
          <li>狀態統一在父組件管理</li>
          <li>子組件是「受控組件」，完全由父組件控制</li>
        </ul>
      </div>
    </div>
  );
}

export default ParentComponent;

// ============================================
// Angular 對應版本（參考）:
// ============================================
// // 子組件
// @Component({
//   selector: 'app-child',
//   template: `
//     <div>
//       <label>
//         子組件輸入框:
//         <input
//           type="text"
//           [value]="value"
//           (input)="onChange.emit($event.target.value)"
//         />
//       </label>
//       <p>當前值: {{ value }}</p>
//     </div>
//   `
// })
// export class ChildComponent {
//   @Input() value!: string;
//   @Output() onChange = new EventEmitter<string>();
// }
//
// // 父組件
// @Component({
//   selector: 'app-parent',
//   template: `
//     <div>
//       <h2>雙向綁定範例</h2>
//       <label>
//         父組件輸入框:
//         <input type="text" [(ngModel)]="inputValue" />
//       </label>
//       <app-child
//         [value]="inputValue"
//         (onChange)="inputValue = $event"
//       ></app-child>
//     </div>
//   `
// })
// export class ParentComponent {
//   inputValue = '';
//   
//   // Angular 也可以使用雙向綁定語法糖：
//   // <app-child [(value)]="inputValue"></app-child>
// }

