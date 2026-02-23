import ParentComponent from './UnidirectionalDataFlow'
 /** React 基礎組件範例
 * 對比 Angular 組件結構
 */

// React 19 函數式組件（推薦方式）
// 對應 Angular: @Component({ selector: 'app-basic', template: '...' })
function BasicComponent() {
  
  // JSX 返回（類似 Angular 的 template）
  return (
    <div>
<ParentComponent />
    </div>
  );
}

// 導出組件（類似 Angular 的 export class）
export default BasicComponent;

// ============================================
// Angular 對應版本（參考）:
// ============================================
// @Component({
//   selector: 'app-basic',
//   template: `
//     <div>
//       <h1>{{ message }}</h1>
//       <p>這是一個基本的 Angular 組件</p>
//     </div>
//   `
// })
// export class BasicComponent {
//   message = 'Hello, Angular!';
// }

