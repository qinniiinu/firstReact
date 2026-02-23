/**
 * JSX 屬性綁定範例
 * 對比 Angular 的屬性、類別、樣式綁定
 */

function AttributeBinding() {
  const imageUrl = 'https://via.placeholder.com/150';
  const imageAlt = '範例圖片';
  const isActive = true;
  const isDisabled = false;
  const textColor = 'blue';
  const fontSize = '18px';
  
  return (
    <div>
      <h2>屬性綁定範例</h2>
      
      {/* 基本屬性綁定 */}
      {/* Angular: [src]="imageUrl" */}
      <img src={imageUrl} alt={imageAlt} />
      
      <hr />
      
      {/* 類別綁定 */}
      {/* Angular: [class.active]="isActive" */}
      <div className={isActive ? 'active' : ''}>
        條件類別
      </div>
      
      {/* 多個類別 */}
      {/* Angular: [ngClass]="{active: isActive, disabled: isDisabled}" */}
      <div className={`base-class ${isActive ? 'active' : ''} ${isDisabled ? 'disabled' : ''}`}>
        多類別範例
      </div>
      
      {/* 使用陣列和過濾 */}
      <div className={['base-class', isActive && 'active', isDisabled && 'disabled']
        .filter(Boolean)
        .join(' ')}>
        使用陣列方式
      </div>
      
      <hr />
      
      {/* 樣式綁定 */}
      {/* Angular: [style.color]="textColor" */}
      <div style={{ color: textColor }}>
        內聯樣式 - 單一屬性
      </div>
      
      {/* Angular: [ngStyle]="{color: textColor, fontSize: fontSize}" */}
      <div style={{ 
        color: textColor, 
        fontSize: fontSize,
        fontWeight: 'bold'
      }}>
        內聯樣式 - 多個屬性
      </div>
      
      {/* 動態樣式 */}
      <div style={{
        padding: '10px',
        backgroundColor: isActive ? 'lightgreen' : 'lightgray',
        border: `2px solid ${textColor}`
      }}>
        動態樣式範例
      </div>
      
      <hr />
      
      {/* 布林屬性 */}
      {/* React 中，true 可以省略，false 需要明確傳遞 */}
      <input type="checkbox" checked={isActive} readOnly />
      <button disabled={isDisabled}>禁用按鈕</button>
      
      {/* data 屬性 */}
      <div data-testid="example" data-value={count}>
        資料屬性範例
      </div>
    </div>
  );
  
  const count = 42;
}

export default AttributeBinding;

// ============================================
// Angular 對應版本（參考）:
// ============================================
// @Component({
//   selector: 'app-attribute-binding',
//   template: `
//     <div>
//       <h2>屬性綁定範例</h2>
//       
//       <!-- 基本屬性綁定 -->
//       <img [src]="imageUrl" [alt]="imageAlt" />
//       
//       <hr />
//       
//       <!-- 類別綁定 -->
//       <div [class.active]="isActive">條件類別</div>
//       <div [ngClass]="{active: isActive, disabled: isDisabled}">
//         多類別範例
//       </div>
//       
//       <hr />
//       
//       <!-- 樣式綁定 -->
//       <div [style.color]="textColor">內聯樣式 - 單一屬性</div>
//       <div [ngStyle]="{color: textColor, fontSize: fontSize, fontWeight: 'bold'}">
//         內聯樣式 - 多個屬性
//       </div>
//       
//       <div [ngStyle]="{
//         padding: '10px',
//         backgroundColor: isActive ? 'lightgreen' : 'lightgray',
//         border: '2px solid ' + textColor
//       }">
//         動態樣式範例
//       </div>
//       
//       <hr />
//       
//       <!-- 布林屬性 -->
//       <input type="checkbox" [checked]="isActive" />
//       <button [disabled]="isDisabled">禁用按鈕</button>
//       
//       <!-- data 屬性 -->
//       <div data-testid="example" [attr.data-value]="count">
//         資料屬性範例
//       </div>
//     </div>
//   `
// })
// export class AttributeBindingComponent {
//   imageUrl = 'https://via.placeholder.com/150';
//   imageAlt = '範例圖片';
//   isActive = true;
//   isDisabled = false;
//   textColor = 'blue';
//   fontSize = '18px';
//   count = 42;
// }

