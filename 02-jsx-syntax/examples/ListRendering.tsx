/**
 * JSX 列表渲染範例
 * 對比 Angular 的 *ngFor
 */

import { useState } from 'react';

interface Item {
  id: number;
  name: string;
  price: number;
}

function ListRendering() {
  const [items, setItems] = useState<Item[]>([
    { id: 1, name: '蘋果', price: 50 },
    { id: 2, name: '香蕉', price: 30 },
    { id: 3, name: '橘子', price: 40 },
  ]);
  
  // 新增項目
  const addItem = () => {
    const newId = Math.max(...items.map(i => i.id), 0) + 1;
    setItems([...items, { id: newId, name: `商品 ${newId}`, price: Math.floor(Math.random() * 100) }]);
  };
  
  // 刪除項目
  const removeItem = (id: number) => {
    setItems(items.filter(item => item.id !== id));
  };
  
  return (
    <div>
      <h2>列表渲染範例</h2>
      
      {/* 基本列表渲染 */}
      {/* Angular: *ngFor="let item of items" */}
      <section>
        <h3>基本列表</h3>
        <ul>
          {items.map((item) => (
            <li key={item.id}>
              {item.name} - ${item.price}
            </li>
          ))}
        </ul>
      </section>
      
      <hr />
      
      {/* 帶索引的列表 */}
      {/* Angular: *ngFor="let item of items; let i = index" */}
      <section>
        <h3>帶索引的列表</h3>
        <ul>
          {items.map((item, index) => (
            <li key={item.id}>
              {index + 1}. {item.name} - ${item.price}
            </li>
          ))}
        </ul>
      </section>
      
      <hr />
      
      {/* 條件列表渲染 */}
      {/* Angular: *ngFor 可以與 *ngIf 組合使用 */}
      <section>
        <h3>條件列表渲染</h3>
        {items.length > 0 ? (
          <ul>
            {items.map((item) => (
              <li key={item.id}>
                {item.name} - ${item.price}
              </li>
            ))}
          </ul>
        ) : (
          <p>目前沒有項目</p>
        )}
      </section>
      
      <hr />
      
      {/* 複雜列表渲染 */}
      {/* Angular: 可以在模板中使用複雜的表達式 */}
      <section>
        <h3>複雜列表渲染</h3>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>名稱</th>
              <th>價格</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>${item.price}</td>
                <td>
                  <button onClick={() => removeItem(item.id)}>
                    刪除
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      
      <hr />
      
      {/* 列表操作 */}
      <section>
        <h3>列表操作</h3>
        <button onClick={addItem}>新增項目</button>
        <p>總項目數: {items.length}</p>
        <p>總價格: ${items.reduce((sum, item) => sum + item.price, 0)}</p>
      </section>
      
      <hr />
      
      {/* key 的重要性說明 */}
      <section style={{ padding: '10px', background: '#f0f0f0' }}>
        <h3>關於 key 的重要性</h3>
        <ul>
          <li><strong>key 是必需的</strong>：React 使用 key 來識別列表項目的變化</li>
          <li><strong>key 必須唯一</strong>：每個 key 在列表中應該是唯一的</li>
          <li><strong>使用穩定的識別符</strong>：優先使用資料的 ID，而非索引</li>
          <li><strong>類似 Angular 的 trackBy</strong>：幫助 React 高效更新 DOM</li>
        </ul>
        <p style={{ color: 'red' }}>
          ⚠️ 警告：不要使用索引作為 key（除非列表不會重新排序）
        </p>
      </section>
    </div>
  );
}

export default ListRendering;

// ============================================
// Angular 對應版本（參考）:
// ============================================
// @Component({
//   selector: 'app-list-rendering',
//   template: `
//     <div>
//       <h2>列表渲染範例</h2>
//       
//       <!-- 基本列表渲染 -->
//       <section>
//         <h3>基本列表</h3>
//         <ul>
//           <li *ngFor="let item of items">
//             {{ item.name }} - ${{ item.price }}
//           </li>
//         </ul>
//       </section>
//       
//       <hr />
//       
//       <!-- 帶索引的列表 -->
//       <section>
//         <h3>帶索引的列表</h3>
//         <ul>
//           <li *ngFor="let item of items; let i = index">
//             {{ i + 1 }}. {{ item.name }} - ${{ item.price }}
//           </li>
//         </ul>
//       </section>
//       
//       <hr />
//       
//       <!-- 條件列表渲染 -->
//       <section>
//         <h3>條件列表渲染</h3>
//         <ul *ngIf="items.length > 0; else emptyBlock">
//           <li *ngFor="let item of items">
//             {{ item.name }} - ${{ item.price }}
//           </li>
//         </ul>
//         <ng-template #emptyBlock>
//           <p>目前沒有項目</p>
//         </ng-template>
//       </section>
//       
//       <hr />
//       
//       <!-- 複雜列表渲染 -->
//       <section>
//         <h3>複雜列表渲染</h3>
//         <table>
//           <thead>
//             <tr>
//               <th>ID</th>
//               <th>名稱</th>
//               <th>價格</th>
//               <th>操作</th>
//             </tr>
//           </thead>
//           <tbody>
//             <tr *ngFor="let item of items">
//               <td>{{ item.id }}</td>
//               <td>{{ item.name }}</td>
//               <td>${{ item.price }}</td>
//               <td>
//                 <button (click)="removeItem(item.id)">刪除</button>
//               </td>
//             </tr>
//           </tbody>
//         </table>
//       </section>
//       
//       <hr />
//       
//       <!-- 列表操作 -->
//       <section>
//         <h3>列表操作</h3>
//         <button (click)="addItem()">新增項目</button>
//         <p>總項目數: {{ items.length }}</p>
//         <p>總價格: ${{ getTotalPrice() }}</p>
//       </section>
//       
//       <hr />
//       
//       <!-- trackBy 優化 -->
//       <section>
//         <h3>使用 trackBy 優化</h3>
//         <ul>
//           <li *ngFor="let item of items; trackBy: trackByFn">
//             {{ item.name }} - ${{ item.price }}
//           </li>
//         </ul>
//       </section>
//     </div>
//   `
// })
// export class ListRenderingComponent {
//   items: Item[] = [
//     { id: 1, name: '蘋果', price: 50 },
//     { id: 2, name: '香蕉', price: 30 },
//     { id: 3, name: '橘子', price: 40 },
//   ];
//   
//   addItem() {
//     const newId = Math.max(...this.items.map(i => i.id), 0) + 1;
//     this.items.push({ id: newId, name: `商品 ${newId}`, price: Math.floor(Math.random() * 100) });
//   }
//   
//   removeItem(id: number) {
//     this.items = this.items.filter(item => item.id !== id);
//   }
//   
//   getTotalPrice() {
//     return this.items.reduce((sum, item) => sum + item.price, 0);
//   }
//   
//   trackByFn(index: number, item: Item) {
//     return item.id; // 類似 React 的 key
//   }
// }

