/**
 * JSX 基本語法範例
 * 對比 Angular 模板語法
 */

function BasicJSX() {
  const title = 'React JSX 範例';
  const userName = '學習者';
  const count = 42;
  
  return (
    <div>
      {/* JSX 註解：使用 {/* */} 語法 */}
      
      {/* 表達式插值：使用 { } 而非 Angular 的 {{ }} */}
      <h1>{title}</h1>
      <p>Hello, {userName}!</p>
      
      {/* JavaScript 表達式 */}
      <p>計數: {count}</p>
      <p>計算結果: {count * 2}</p>
      <p>字串連接: {'Hello, ' + userName + '!'}</p>
      
      {/* 三元運算子 */}
      <p>狀態: {count > 0 ? '正數' : '零或負數'}</p>
      
      {/* 函數調用 */}
      <p>格式化: {new Date().toLocaleDateString()}</p>
    </div>
  );
}

export default BasicJSX;

// ============================================
// Angular 對應版本（參考）:
// ============================================
// @Component({
//   selector: 'app-basic-jsx',
//   template: `
//     <div>
//       <!-- Angular 註解：使用 HTML 註解 -->
//       
//       <!-- 表達式插值：使用 {{ }} -->
//       <h1>{{ title }}</h1>
//       <p>Hello, {{ userName }}!</p>
//       
//       <!-- 表達式 -->
//       <p>計數: {{ count }}</p>
//       <p>計算結果: {{ count * 2 }}</p>
//       <p>字串連接: {{ 'Hello, ' + userName + '!' }}</p>
//       
//       <!-- 三元運算子 -->
//       <p>狀態: {{ count > 0 ? '正數' : '零或負數' }}</p>
//       
//       <!-- 方法調用 -->
//       <p>格式化: {{ getFormattedDate() }}</p>
//     </div>
//   `
// })
// export class BasicJSXComponent {
//   title = 'Angular 模板範例';
//   userName = '學習者';
//   count = 42;
//   
//   getFormattedDate() {
//     return new Date().toLocaleDateString();
//   }
// }

